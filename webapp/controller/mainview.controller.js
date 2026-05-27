sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("com.databinding.controller.mainview", {
        onInit() {

            var oTempObject = {
                "name": "charan",
                "age": "23"
            }

            var omodel = new JSONModel(oTempObject);
            this.getView().setModel(omodel, "twowaymodel");

            var oModel2 = new JSONModel(oTempObject);
            oModel2.setDefaultBindingMode("OneWay");
            this.getView().setModel(oModel2, "oneWayModel");

        }
    });
});     