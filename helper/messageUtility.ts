import addToCartData from "../testAssets/testData/addToCartData";

export function buildAddedToCartMessage(
    productName: string
): string {
    return (
        addToCartData
            .confirmationMessage.prefix +
        productName +
        addToCartData
            .confirmationMessage.suffix
    );
}