import type { MessageDescriptor, PrimitiveType } from 'react-intl';

export type TranslationKey = NonNullable<MessageDescriptor['id']>;
export type TranslationVariable = Record<string, PrimitiveType>;
