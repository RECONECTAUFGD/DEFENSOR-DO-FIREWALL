gdjs.Vit_243riaCode = {};
gdjs.Vit_243riaCode.localVariables = [];
gdjs.Vit_243riaCode.idToCallbackMap = new Map();
gdjs.Vit_243riaCode.GDNewTextObjects1= [];
gdjs.Vit_243riaCode.GDNewTextObjects2= [];
gdjs.Vit_243riaCode.GDNewSpriteObjects1= [];
gdjs.Vit_243riaCode.GDNewSpriteObjects2= [];
gdjs.Vit_243riaCode.GDNewText2Objects1= [];
gdjs.Vit_243riaCode.GDNewText2Objects2= [];
gdjs.Vit_243riaCode.GDvitoriosoObjects1= [];
gdjs.Vit_243riaCode.GDvitoriosoObjects2= [];
gdjs.Vit_243riaCode.GDtransitionObjects1= [];
gdjs.Vit_243riaCode.GDtransitionObjects2= [];


gdjs.Vit_243riaCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(12).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.Vit_243riaCode.GDNewTextObjects1);
{for(var i = 0, len = gdjs.Vit_243riaCode.GDNewTextObjects1.length ;i < len;++i) {
    gdjs.Vit_243riaCode.GDNewTextObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(12).getAsNumber() != 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText2"), gdjs.Vit_243riaCode.GDNewText2Objects1);
{for(var i = 0, len = gdjs.Vit_243riaCode.GDNewText2Objects1.length ;i < len;++i) {
    gdjs.Vit_243riaCode.GDNewText2Objects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("transition"), gdjs.Vit_243riaCode.GDtransitionObjects1);
{for(var i = 0, len = gdjs.Vit_243riaCode.GDtransitionObjects1.length ;i < len;++i) {
    gdjs.Vit_243riaCode.GDtransitionObjects1[i].getBehavior("FlashTransitionPainter").PaintEffect("0;0;0", 1, "Flash", "Backward", 0, null);
}
}
}

}


};

gdjs.Vit_243riaCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Vit_243riaCode.GDNewTextObjects1.length = 0;
gdjs.Vit_243riaCode.GDNewTextObjects2.length = 0;
gdjs.Vit_243riaCode.GDNewSpriteObjects1.length = 0;
gdjs.Vit_243riaCode.GDNewSpriteObjects2.length = 0;
gdjs.Vit_243riaCode.GDNewText2Objects1.length = 0;
gdjs.Vit_243riaCode.GDNewText2Objects2.length = 0;
gdjs.Vit_243riaCode.GDvitoriosoObjects1.length = 0;
gdjs.Vit_243riaCode.GDvitoriosoObjects2.length = 0;
gdjs.Vit_243riaCode.GDtransitionObjects1.length = 0;
gdjs.Vit_243riaCode.GDtransitionObjects2.length = 0;

gdjs.Vit_243riaCode.eventsList0(runtimeScene);
gdjs.Vit_243riaCode.GDNewTextObjects1.length = 0;
gdjs.Vit_243riaCode.GDNewTextObjects2.length = 0;
gdjs.Vit_243riaCode.GDNewSpriteObjects1.length = 0;
gdjs.Vit_243riaCode.GDNewSpriteObjects2.length = 0;
gdjs.Vit_243riaCode.GDNewText2Objects1.length = 0;
gdjs.Vit_243riaCode.GDNewText2Objects2.length = 0;
gdjs.Vit_243riaCode.GDvitoriosoObjects1.length = 0;
gdjs.Vit_243riaCode.GDvitoriosoObjects2.length = 0;
gdjs.Vit_243riaCode.GDtransitionObjects1.length = 0;
gdjs.Vit_243riaCode.GDtransitionObjects2.length = 0;


return;

}

gdjs['Vit_243riaCode'] = gdjs.Vit_243riaCode;
