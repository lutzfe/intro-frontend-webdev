import JSONModel from "sap/ui/model/json/JSONModel";
import BaseController from "./BaseController";

/**
 * @namespace intro.webdev.frontend.controller
 */

export default class Main extends BaseController {
	private _loginDataModel = new JSONModel({
		email: "",
		password: ""
	});
	onInit(): void {
		this.setModel(this._loginDataModel);
	}
}
