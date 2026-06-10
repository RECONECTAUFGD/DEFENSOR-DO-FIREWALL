gdjs.derrotaCode = {};
gdjs.derrotaCode.localVariables = [];
gdjs.derrotaCode.idToCallbackMap = new Map();
gdjs.derrotaCode.GDNewTextObjects1= [];
gdjs.derrotaCode.GDNewTextObjects2= [];
gdjs.derrotaCode.GDNewSpriteObjects1= [];
gdjs.derrotaCode.GDNewSpriteObjects2= [];
gdjs.derrotaCode.GDNewText2Objects1= [];
gdjs.derrotaCode.GDNewText2Objects2= [];
gdjs.derrotaCode.GDNewSprite2Objects1= [];
gdjs.derrotaCode.GDNewSprite2Objects2= [];
gdjs.derrotaCode.GDtransitionObjects1= [];
gdjs.derrotaCode.GDtransitionObjects2= [];


gdjs.derrotaCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "tela inicial", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.doesSceneExist(runtimeScene, "derrota");
if (isConditionTrue_0) {
{gdjs.evtTools.input.showCursor(runtimeScene);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(12).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.derrotaCode.GDNewTextObjects1);
{for(var i = 0, len = gdjs.derrotaCode.GDNewTextObjects1.length ;i < len;++i) {
    gdjs.derrotaCode.GDNewTextObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(12).getAsNumber() < 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText2"), gdjs.derrotaCode.GDNewText2Objects1);
{for(var i = 0, len = gdjs.derrotaCode.GDNewText2Objects1.length ;i < len;++i) {
    gdjs.derrotaCode.GDNewText2Objects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("transition"), gdjs.derrotaCode.GDtransitionObjects1);
{for(var i = 0, len = gdjs.derrotaCode.GDtransitionObjects1.length ;i < len;++i) {
    gdjs.derrotaCode.GDtransitionObjects1[i].getBehavior("FlashTransitionPainter").PaintEffect("0;0;0", 1, "Flash", "Backward", 0, null);
}
}
}

}


};

gdjs.derrotaCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.derrotaCode.GDNewTextObjects1.length = 0;
gdjs.derrotaCode.GDNewTextObjects2.length = 0;
gdjs.derrotaCode.GDNewSpriteObjects1.length = 0;
gdjs.derrotaCode.GDNewSpriteObjects2.length = 0;
gdjs.derrotaCode.GDNewText2Objects1.length = 0;
gdjs.derrotaCode.GDNewText2Objects2.length = 0;
gdjs.derrotaCode.GDNewSprite2Objects1.length = 0;
gdjs.derrotaCode.GDNewSprite2Objects2.length = 0;
gdjs.derrotaCode.GDtransitionObjects1.length = 0;
gdjs.derrotaCode.GDtransitionObjects2.length = 0;

gdjs.derrotaCode.eventsList0(runtimeScene);
gdjs.derrotaCode.GDNewTextObjects1.length = 0;
gdjs.derrotaCode.GDNewTextObjects2.length = 0;
gdjs.derrotaCode.GDNewSpriteObjects1.length = 0;
gdjs.derrotaCode.GDNewSpriteObjects2.length = 0;
gdjs.derrotaCode.GDNewText2Objects1.length = 0;
gdjs.derrotaCode.GDNewText2Objects2.length = 0;
gdjs.derrotaCode.GDNewSprite2Objects1.length = 0;
gdjs.derrotaCode.GDNewSprite2Objects2.length = 0;
gdjs.derrotaCode.GDtransitionObjects1.length = 0;
gdjs.derrotaCode.GDtransitionObjects2.length = 0;


return;

}

gdjs['derrotaCode'] = gdjs.derrotaCode;
