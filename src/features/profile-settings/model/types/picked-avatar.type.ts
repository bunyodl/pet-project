/** A local PNG ready to upload. `size` is in bytes. */
export interface PickedAvatar {
    uri: string;
    name: string;
    type: 'image/png';
    size: number;
}
