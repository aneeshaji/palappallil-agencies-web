import { describe, expect, it } from 'vitest';
import { getRouteMeta, SITE_URL } from './seo';
import { CATEGORY_INTROS, FAQS, PRODUCTS } from '../data/palappallilData';

describe('getRouteMeta', () => {
  it('returns the home page metadata', () => {
    const meta = getRouteMeta('/');
    expect(meta.title).toContain('Palappallil Agencies');
    expect(meta.canonical).toBe('/');
    expect(meta.noindex).toBe(false);
    expect(meta.image).toMatch(/^https?:\/\/.+\/og-image\.jpg$/);
  });

  it('normalises trailing slashes', () => {
    expect(getRouteMeta('/projects/').canonical).toBe('/projects');
    expect(getRouteMeta('/collections/?ref=x').canonical).toBe('/collections');
  });

  it('maps collection slugs to category metadata', () => {
    const meta = getRouteMeta('/collections/kitchen');
    expect(meta.title).toContain('Modular Kitchens');
    expect(meta.canonical).toBe('/collections/kitchen');
    expect(meta.description.length).toBeLessThanOrEqual(165);
  });

  it('builds product metadata and JSON-LD', () => {
    const product = PRODUCTS[0];
    const meta = getRouteMeta(`/product/${product.id}`);
    expect(meta.title).toContain(product.title);
    expect(meta.canonical).toBe(`/product/${product.id}`);
    expect(meta.type).toBe('product');

    const productSchema = meta.jsonLd.find((item) => item['@type'] === 'Product');
    expect(productSchema.sku).toBe(product.id);
    expect(productSchema.image[0]).toContain('/assets/');
    expect(meta.jsonLd.some((item) => item['@type'] === 'BreadcrumbList')).toBe(true);
  });

  it('marks unknown products as noindex 404s', () => {
    const meta = getRouteMeta('/product/does-not-exist');
    expect(meta.noindex).toBe(true);
    expect(meta.title).toContain('Page Not Found');
  });

  it('marks unknown routes as noindex 404s', () => {
    expect(getRouteMeta('/definitely-not-a-page').noindex).toBe(true);
  });

  it('adds FAQ structured data on the contact page', () => {
    const meta = getRouteMeta('/contact');
    const faq = meta.jsonLd.find((item) => item['@type'] === 'FAQPage');
    expect(faq.mainEntity).toHaveLength(FAQS.length);
  });

  it('adds Service structured data on the services page', () => {
    const meta = getRouteMeta('/services');
    expect(meta.jsonLd.some((item) => item['@type'] === 'Service')).toBe(true);
  });

  it('uses the configured site URL for social images', () => {
    expect(SITE_URL).not.toMatch(/\/$/);
    expect(getRouteMeta('/about').image.startsWith(SITE_URL)).toBe(true);
  });

  it('exposes a category intro for every collection page', () => {
    const categories = ['kitchen', 'hall', 'bedroom', 'stair', 'partition'];
    for (const slug of categories) {
      const meta = getRouteMeta(`/collections/${slug}`);
      expect(meta.noindex).toBe(false);
      expect(Object.values(CATEGORY_INTROS).some((intro) => meta.description.includes(intro.note))).toBe(
        true
      );
    }
  });
});
