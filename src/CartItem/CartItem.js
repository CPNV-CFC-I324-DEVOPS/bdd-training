"use strict";

const InvalidArticleIdException = require("./InvalidArticleIdException.js");
const InvalidQuantityException = require("./InvalidQuantityException.js");
const InvalidPriceException = require("./InvalidPriceException.js");

module.exports = class CartItem {

    //region private attributes
    //TODO Missing private attributs
    _articleId;
    _name;
    _quantity;
    _price;

    //endregion private attributes

    //region public methods
    constructor(articleId, name, quantity, price) {
        //TODO Implement this method
        this._articleId = articleId;
        this._name = name;
        this._quantity = quantity;
        this._price = price;
    }

    get articleId() {
        //TODO Implement this method
        return this._articleId;
    }

    get name() {
        //TODO Implement this method
        return this._name;
    }

    get quantity() {
        //TODO Implement this method
        return this._quantity;
    }

    set quantity(value) {
        //TODO Implement this method
        this.#validateQuantity(value);
        this._quantity = value;
    }

    get price() {
        //TODO Implement this method
        return this._price
    }

    set price(value) {
        //TODO Implement this method
        this.#validatePrice(value);
        this._price = value;
    }

    get total() {
        //TODO Implement this method
        return this._price * this._quantity;
    }
    //endregion public methods

    //region private methods
    set #articleId(value) {
        //TODO Implement this method
    }

    set #name(value) {
        return this._name = value;
    }

    #validateArticleId(articleId) {
        //TODO Implement this method
    }

    #validateQuantity(quantity) {
        //TODO Implement this method
    }

    #validatePrice(price) {
        //TODO Implement this method
    }
    //endregion private methods
}



