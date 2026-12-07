import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

const SITE_URL = 'https://LibreCoach.com';
const ORG_ID = `${SITE_URL}/#organization`;
const PERSON_ID = `${SITE_URL}/#author`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const SEO_TITLES: Record<string, string> = {
  '': 'LibreCoach — Open-Source RV-C Control with Home Assistant',
  'advanced-setup': 'Advanced RV Home Assistant Setup | LibreCoach',
  'advanced-setup/apps': 'Recommended Home Assistant Apps for RVs | LibreCoach',
  'advanced-setup/backup': 'Home Assistant Backup Guide for RVs | LibreCoach',
  'advanced-setup/hacs': 'Home Assistant Marketplace (HACS) | LibreCoach',
  'build/assembly': 'Raspberry Pi Hardware Assembly Guide | LibreCoach',
  'build/can-cable': 'NMEA 2000 RV-C CAN Cable Assembly | LibreCoach',
  'build/connection': 'Connecting LibreCoach to Your RV CAN Bus | LibreCoach',
  'build/hardware': 'DIY Hardware BOM & Recommended Parts | LibreCoach',
  'build/overview': 'DIY Hardware Build Overview | LibreCoach',
  'build/software': 'Home Assistant & LibreCoach Software Install | LibreCoach',
  'build/system-prep': 'Home Assistant OS & CAN HAT Setup | LibreCoach',
  'community/about': 'About LibreCoach & Author Ted (Backroads4Me)',
  'community/connect': 'Community, Support & Bug Reports | LibreCoach',
  'community/faq': 'RV-C & Home Assistant FAQ | LibreCoach',
  'configuration/dashboards': 'Custom RV Home Assistant Dashboards | LibreCoach',
  'configuration/import-export': 'Import & Export RV Configurations | LibreCoach',
  'configuration/mobile': 'Home Assistant Companion App Setup | LibreCoach',
  'configuration/remote-access': 'RV Remote Access Options Compared | LibreCoach',
  'configuration/victron': 'Victron Cerbo GX MQTT Integration | LibreCoach',
  kit: 'Pre-Assembled LibreCoach Kit ($400) | LibreCoach',
  'kit/setup': 'Pre-Assembled LibreCoach Kit Setup Guide | LibreCoach',
  'reference/rvc': 'About RV-C Networks & CAN Messages | LibreCoach',
};

const SECTION_META: Record<string, { label: string; url: string }> = {
  'start-here': { label: 'Start Here', url: `${SITE_URL}/start-here/what-is-librecoach/` },
  build: { label: 'Build', url: `${SITE_URL}/build/overview/` },
  configuration: { label: 'Configuration', url: `${SITE_URL}/configuration/identify-devices/` },
  'advanced-setup': { label: 'Advanced Setup', url: `${SITE_URL}/advanced-setup/` },
  community: { label: 'Community', url: `${SITE_URL}/community/about/` },
  reference: { label: 'Reference', url: `${SITE_URL}/reference/rvc/` },
  kit: { label: 'Pre-Assembled Kit', url: `${SITE_URL}/kit/` },
};

function normalizeId(id: string): string {
  return id.replace(/\/index$/, '').replace(/^index$/, '');
}

function buildBreadcrumbs(id: string, title: string, canonicalUrl: string) {
  const cleanId = normalizeId(id);
  const items: Array<{ '@type': string; position: number; name: string; item: string }> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${SITE_URL}/`,
    },
  ];

  if (!cleanId) {
    return items;
  }

  const segments = cleanId.split('/');
  if (segments.length === 2) {
    const [section] = segments;
    const sectionMeta = SECTION_META[section];
    if (sectionMeta) {
      items.push({
        '@type': 'ListItem',
        position: 2,
        name: sectionMeta.label,
        item: sectionMeta.url,
      });
      items.push({
        '@type': 'ListItem',
        position: 3,
        name: title,
        item: canonicalUrl,
      });
      return items;
    }
  }

  items.push({
    '@type': 'ListItem',
    position: 2,
    name: title,
    item: canonicalUrl,
  });
  return items;
}

export const onRequest = defineRouteMiddleware((context) => {
  const { starlightRoute } = context.locals;
  const { id, entry, head, lastUpdated } = starlightRoute;

  if (id === '404') {
    return;
  }

  const cleanId = normalizeId(id);
  const canonicalEntry = head.find((item) => item.tag === 'link' && item.attrs?.rel === 'canonical');
  const canonicalUrl =
    (typeof canonicalEntry?.attrs?.href === 'string' && canonicalEntry.attrs.href) ||
    `${SITE_URL}${cleanId ? `/${cleanId}/` : '/'}`;

  const overrideTitle = SEO_TITLES[cleanId];
  if (overrideTitle) {
    const titleTag = head.find((item) => item.tag === 'title');
    if (titleTag) {
      titleTag.content = overrideTitle;
    }
  }

  const ogTypeTag = head.find((item) => item.tag === 'meta' && item.attrs?.property === 'og:type');
  if (ogTypeTag?.attrs) {
    if (cleanId === '') {
      ogTypeTag.attrs.content = 'website';
    } else if (cleanId === 'kit') {
      ogTypeTag.attrs.content = 'product';
    }
  }

  head.push({
    tag: 'meta',
    attrs: {
      name: 'author',
      content: 'Ted (Backroads4Me)',
    },
  });

  if (lastUpdated) {
    head.push({
      tag: 'meta',
      attrs: {
        property: 'article:modified_time',
        content: lastUpdated.toISOString(),
      },
    });
  }

  const personNode = {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Ted',
    alternateName: 'Backroads4Me',
    email: 'mailto:ted@librecoach.com',
    url: `${SITE_URL}/community/about/`,
    sameAs: ['https://github.com/Backroads4Me'],
  };

  const organizationNode = {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'LibreCoach',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icons/favicon-512.png`,
    founder: { '@id': PERSON_ID },
    email: 'mailto:ted@librecoach.com',
    sameAs: [
      'https://github.com/Backroads4Me/ha-addons',
      'https://github.com/backroads4me/librecoach-site',
      'https://www.facebook.com/groups/librecoach/',
      'https://discord.gg/VZCAESHn2h',
    ],
  };

  const graph: Array<Record<string, unknown>> = [personNode, organizationNode];

  if (cleanId === '') {
    graph.push({
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      name: 'LibreCoach',
      url: `${SITE_URL}/`,
      description: entry.data.description,
      publisher: { '@id': ORG_ID },
      inLanguage: 'en',
    });
  } else {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: buildBreadcrumbs(id, entry.data.title, canonicalUrl),
    });

    if (cleanId === 'kit') {
      graph.push({
        '@type': 'Product',
        name: 'Pre-Assembled LibreCoach Kit',
        description: entry.data.description,
        image: `${SITE_URL}/og-default.png`,
        url: canonicalUrl,
        brand: { '@id': ORG_ID },
        offers: {
          '@type': 'Offer',
          price: '400.00',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: canonicalUrl,
          seller: { '@id': ORG_ID },
          shippingDetails: {
            '@type': 'OfferShippingDetails',
            shippingRate: {
              '@type': 'MonetaryAmount',
              value: '0.00',
              currency: 'USD',
            },
          },
        },
      });
    } else {
      graph.push({
        '@type': 'TechArticle',
        headline: entry.data.title,
        description: entry.data.description,
        url: canonicalUrl,
        mainEntityOfPage: canonicalUrl,
        author: { '@id': PERSON_ID },
        publisher: { '@id': ORG_ID },
        inLanguage: 'en',
        ...(lastUpdated ? { dateModified: lastUpdated.toISOString() } : {}),
      });
    }
  }

  head.push({
    tag: 'script',
    attrs: {
      type: 'application/ld+json',
    },
    content: JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    }),
  });
});
