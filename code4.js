gdjs.Uma_32produ_231_227o_46_46_46Code = {};
gdjs.Uma_32produ_231_227o_46_46_46Code.localVariables = [];
gdjs.Uma_32produ_231_227o_46_46_46Code.idToCallbackMap = new Map();
gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects1= [];
gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects2= [];
gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects3= [];
gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects4= [];
gdjs.Uma_32produ_231_227o_46_46_46Code.GDfundopretoObjects1= [];
gdjs.Uma_32produ_231_227o_46_46_46Code.GDfundopretoObjects2= [];
gdjs.Uma_32produ_231_227o_46_46_46Code.GDfundopretoObjects3= [];
gdjs.Uma_32produ_231_227o_46_46_46Code.GDfundopretoObjects4= [];
gdjs.Uma_32produ_231_227o_46_46_46Code.GDumjogoporObjects1= [];
gdjs.Uma_32produ_231_227o_46_46_46Code.GDumjogoporObjects2= [];
gdjs.Uma_32produ_231_227o_46_46_46Code.GDumjogoporObjects3= [];
gdjs.Uma_32produ_231_227o_46_46_46Code.GDumjogoporObjects4= [];
gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects1= [];
gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects2= [];
gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects3= [];
gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects4= [];
gdjs.Uma_32produ_231_227o_46_46_46Code.GDtransitionObjects1= [];
gdjs.Uma_32produ_231_227o_46_46_46Code.GDtransitionObjects2= [];
gdjs.Uma_32produ_231_227o_46_46_46Code.GDtransitionObjects3= [];
gdjs.Uma_32produ_231_227o_46_46_46Code.GDtransitionObjects4= [];


gdjs.Uma_32produ_231_227o_46_46_46Code.asyncCallback23777156 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Uma_32produ_231_227o_46_46_46Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("um_jogo_por"), gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects3);

{for(var i = 0, len = gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects3.length ;i < len;++i) {
    gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects3[i].getBehavior("Tween").addObjectOpacityTween2("um_jogo_por_FadeOut", 0, "linear", 0.5, false);
}
}
gdjs.Uma_32produ_231_227o_46_46_46Code.localVariables.length = 0;
}
gdjs.Uma_32produ_231_227o_46_46_46Code.idToCallbackMap.set(23777156, gdjs.Uma_32produ_231_227o_46_46_46Code.asyncCallback23777156);
gdjs.Uma_32produ_231_227o_46_46_46Code.eventsList0 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.Uma_32produ_231_227o_46_46_46Code.localVariables);
for (const obj of gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects2) asyncObjectsList.addObject("um_jogo_por", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(4), (runtimeScene) => (gdjs.Uma_32produ_231_227o_46_46_46Code.asyncCallback23777156(runtimeScene, asyncObjectsList)), 23777156, asyncObjectsList);
}
}

}


};gdjs.Uma_32produ_231_227o_46_46_46Code.asyncCallback23777060 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Uma_32produ_231_227o_46_46_46Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("um_jogo_por"), gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects2);

{for(var i = 0, len = gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects2.length ;i < len;++i) {
    gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects2[i].getBehavior("Tween").addObjectOpacityTween2("um_jogo_por_FadeIn", 255, "linear", 1, false);
}
}

{ //Subevents
gdjs.Uma_32produ_231_227o_46_46_46Code.eventsList0(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.Uma_32produ_231_227o_46_46_46Code.localVariables.length = 0;
}
gdjs.Uma_32produ_231_227o_46_46_46Code.idToCallbackMap.set(23777060, gdjs.Uma_32produ_231_227o_46_46_46Code.asyncCallback23777060);
gdjs.Uma_32produ_231_227o_46_46_46Code.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Uma_32produ_231_227o_46_46_46Code.localVariables);
for (const obj of gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects1) asyncObjectsList.addObject("um_jogo_por", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Uma_32produ_231_227o_46_46_46Code.asyncCallback23777060(runtimeScene, asyncObjectsList)), 23777060, asyncObjectsList);
}
}

}


};gdjs.Uma_32produ_231_227o_46_46_46Code.asyncCallback23779444 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Uma_32produ_231_227o_46_46_46Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "tela inicial", false);
}
gdjs.Uma_32produ_231_227o_46_46_46Code.localVariables.length = 0;
}
gdjs.Uma_32produ_231_227o_46_46_46Code.idToCallbackMap.set(23779444, gdjs.Uma_32produ_231_227o_46_46_46Code.asyncCallback23779444);
gdjs.Uma_32produ_231_227o_46_46_46Code.eventsList2 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.Uma_32produ_231_227o_46_46_46Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.Uma_32produ_231_227o_46_46_46Code.asyncCallback23779444(runtimeScene, asyncObjectsList)), 23779444, asyncObjectsList);
}
}

}


};gdjs.Uma_32produ_231_227o_46_46_46Code.asyncCallback23779348 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Uma_32produ_231_227o_46_46_46Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("alien"), gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects3);

{for(var i = 0, len = gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects3.length ;i < len;++i) {
    gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects3[i].getBehavior("Tween").addObjectOpacityTween2("FadeInAlien", 0, "linear", 2, false);
}
}

{ //Subevents
gdjs.Uma_32produ_231_227o_46_46_46Code.eventsList2(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.Uma_32produ_231_227o_46_46_46Code.localVariables.length = 0;
}
gdjs.Uma_32produ_231_227o_46_46_46Code.idToCallbackMap.set(23779348, gdjs.Uma_32produ_231_227o_46_46_46Code.asyncCallback23779348);
gdjs.Uma_32produ_231_227o_46_46_46Code.eventsList3 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.Uma_32produ_231_227o_46_46_46Code.localVariables);
for (const obj of gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects2) asyncObjectsList.addObject("alien", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs.Uma_32produ_231_227o_46_46_46Code.asyncCallback23779348(runtimeScene, asyncObjectsList)), 23779348, asyncObjectsList);
}
}

}


};gdjs.Uma_32produ_231_227o_46_46_46Code.asyncCallback23778836 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Uma_32produ_231_227o_46_46_46Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("alien"), gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects2);

{for(var i = 0, len = gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects2.length ;i < len;++i) {
    gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects2[i].getBehavior("Tween").addObjectOpacityTween2("FadeInAlien", 255, "linear", 2, false);
}
}

{ //Subevents
gdjs.Uma_32produ_231_227o_46_46_46Code.eventsList3(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.Uma_32produ_231_227o_46_46_46Code.localVariables.length = 0;
}
gdjs.Uma_32produ_231_227o_46_46_46Code.idToCallbackMap.set(23778836, gdjs.Uma_32produ_231_227o_46_46_46Code.asyncCallback23778836);
gdjs.Uma_32produ_231_227o_46_46_46Code.eventsList4 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Uma_32produ_231_227o_46_46_46Code.localVariables);
for (const obj of gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects1) asyncObjectsList.addObject("alien", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(5), (runtimeScene) => (gdjs.Uma_32produ_231_227o_46_46_46Code.asyncCallback23778836(runtimeScene, asyncObjectsList)), 23778836, asyncObjectsList);
}
}

}


};gdjs.Uma_32produ_231_227o_46_46_46Code.eventsList5 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("um_jogo_por"), gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects1);
{for(var i = 0, len = gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects1.length ;i < len;++i) {
    gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}

{ //Subevents
gdjs.Uma_32produ_231_227o_46_46_46Code.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("alien"), gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects1);
{for(var i = 0, len = gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects1.length ;i < len;++i) {
    gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}

{ //Subevents
gdjs.Uma_32produ_231_227o_46_46_46Code.eventsList4(runtimeScene);} //End of subevents
}

}


};

gdjs.Uma_32produ_231_227o_46_46_46Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects1.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects2.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects3.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects4.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDfundopretoObjects1.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDfundopretoObjects2.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDfundopretoObjects3.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDfundopretoObjects4.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDumjogoporObjects1.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDumjogoporObjects2.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDumjogoporObjects3.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDumjogoporObjects4.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects1.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects2.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects3.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects4.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDtransitionObjects1.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDtransitionObjects2.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDtransitionObjects3.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDtransitionObjects4.length = 0;

gdjs.Uma_32produ_231_227o_46_46_46Code.eventsList5(runtimeScene);
gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects1.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects2.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects3.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDalienObjects4.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDfundopretoObjects1.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDfundopretoObjects2.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDfundopretoObjects3.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDfundopretoObjects4.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDumjogoporObjects1.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDumjogoporObjects2.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDumjogoporObjects3.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDumjogoporObjects4.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects1.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects2.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects3.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDum_9595jogo_9595porObjects4.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDtransitionObjects1.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDtransitionObjects2.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDtransitionObjects3.length = 0;
gdjs.Uma_32produ_231_227o_46_46_46Code.GDtransitionObjects4.length = 0;


return;

}

gdjs['Uma_32produ_231_227o_46_46_46Code'] = gdjs.Uma_32produ_231_227o_46_46_46Code;
