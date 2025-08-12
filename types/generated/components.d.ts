import type { Schema, Struct } from '@strapi/strapi';

export interface CommonMetaTag extends Struct.ComponentSchema {
  collectionName: 'components_common_meta_tags';
  info: {
    displayName: 'metaTag';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    ogImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'common.meta-tag': CommonMetaTag;
    }
  }
}
