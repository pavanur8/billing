sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/Dialog",
    "sap/m/VBox",
    "sap/m/Label",
    "sap/m/Input",
    "sap/m/Button",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (Controller, Dialog, VBox, Label, Input, Button, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend("com.billing.billing.ext.controller.ListReportExtension", {
        onAddPress: function () {
            var oCustomerId = new Input({
                value: "",
                width: "100%",
                liveChange: function () {
                    oCustomerId.setValueState("None");
                }
            });
            var oDeliveryId = new Input({
                value: "",
                width: "100%"
            });
            var oMaterial = new Input({
                value: "",
                width: "100%"
            });
            var oPrice = new Input({
                value: "",
                type: "Text",
                width: "100%"
            });

            var oDialog = new Dialog({
                title: "Add Billing",
                contentWidth: "420px",
                content: [
                    new VBox({
                        width: "100%",
                        items: [
                            new Label({ text: "Customer ID", required: true }),
                            oCustomerId,
                            new Label({ text: "Delivery ID" }),
                            oDeliveryId,
                            new Label({ text: "Material" }),
                            oMaterial,
                            new Label({ text: "Price" }),
                            oPrice
                        ]
                    })
                ],
                beginButton: new Button({
                    text: "Save",
                    type: "Emphasized",
                    press: function () {
                        var sCustomerId = oCustomerId.getValue().trim();

                        if (!sCustomerId) {
                            oCustomerId.setValueState("Error");
                            oCustomerId.setValueStateText("Customer ID is required");
                            oCustomerId.focus();
                            return;
                        }

                        this._createBillingEntry({
                            CustomerId: sCustomerId,
                            DeliveryId: oDeliveryId.getValue().trim(),
                            Material: oMaterial.getValue().trim(),
                            Price: oPrice.getValue().trim()
                        }, oDialog);
                    }.bind(this)
                }),
                endButton: new Button({
                    text: "Cancel",
                    press: function () {
                        oDialog.close();
                    }
                }),
                afterClose: function () {
                    oDialog.destroy();
                }
            });

            oDialog.open();
        },

        _createBillingEntry: function (oProperties, oDialog) {
            var oModel = this.getView().getModel();

            oModel.createEntry("/Billing", {
                properties: oProperties
            });

            oModel.submitChanges({
                success: function () {
                    oDialog.close();
                    MessageToast.show("Billing record added");
                    this.extensionAPI.refreshTable();
                }.bind(this),
                error: function (oError) {
                    MessageBox.error("Could not add the billing record", {
                        title: "Error"
                    });
                }
            });
        }
    });
});
