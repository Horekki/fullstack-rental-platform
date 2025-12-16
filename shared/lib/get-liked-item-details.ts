import { LikedStateItem } from './get-liked-details';

export const getLikedItemDetails = (
    facilities: LikedStateItem['facilities'],
): string => {
    const details = [];

    if (facilities) {
        details.push(...facilities.map((facility) => facility.name));
    }

    return details.join(', ');
};