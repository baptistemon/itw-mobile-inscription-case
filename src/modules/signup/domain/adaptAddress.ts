import type { Address } from '#modules/signup/domain/Address';
import type { GeoJSONAdresses } from '#modules/signup/domain/GeoJSONAdresses';

export const adaptAddresses = (rawAddresses: GeoJSONAdresses): Address[] => {
  return rawAddresses.features.map((rawAddress) => ({
    label: rawAddress.properties.label,
    city: rawAddress.properties.city,
    postCode: rawAddress.properties.postcode,
    streetAndNumber: rawAddress.properties.name,
  }));
};
