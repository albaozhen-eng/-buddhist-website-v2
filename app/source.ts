import { loader } from 'fumadocs-core/source';
import { docs, meta } from '@/.source';
import { createMDXSource } from 'fumadocs-mdx';

const mdxSource = createMDXSource(docs, meta) as any;

export const source = loader({
  source: { files: mdxSource.files() },
  baseUrl: '/docs',
});
