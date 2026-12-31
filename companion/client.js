/* dsh-companion-37 · 反重力游乐场 · 像素双宠打版
 * Independent companion bundle: sits beside the wallpaper skin, never mutates it.
 * Pure DOM/SVG layer for the prototype; the production port can move the same state machine
 * into the official conversation.input.overlay slot.
 */
window.__ModuleLoader__.load({
  id: "dsh-companion-37",
  factory: function () {
    "use strict";

    var VERSION = "0.8.0";
    /* 打版反馈：磁流体光点遮挡输入、观感不佳 → 默认关闭；保留代码便于以后重做更克制的边框。 */
    var FLUID_ENABLED = false;
    var LAYER_ID = "dsh-comp37-layer";
    var STYLE_ID = "dsh-comp37-style";
    var PRISM = {"source":"RMvdesi/obsidian-prism vendor/clawd-mascot/rig (GPL-3.0-only)","px":3,"frames":{"cat":{"width":16,"height":12,"minX":0,"minY":-1,"palette":{"#":"#947fd6","o":"#141413","s":"#735eb5","h":"rgba(20, 20, 19, 0.20)"},"frames":{"idle0":[["#",2,0,1,1],["#",13,0,1,1],["#",2,1,2,1],["#",12,1,2,1],["#",2,2,12,1],["#",2,3,12,1],["#",2,4,2,1],["o",4,4,1,1],["#",5,4,6,1],["o",11,4,1,1],["#",12,4,2,1],["s",15,4,1,1],["#",2,5,2,1],["o",4,5,1,1],["#",5,5,6,1],["o",11,5,1,1],["#",12,5,2,1],["#",15,5,1,1],["#",2,6,12,1],["#",15,6,1,1],["#",2,7,14,1],["#",2,8,12,1],["#",3,9,1,1],["#",5,9,1,1],["#",10,9,1,1],["#",12,9,1,1],["#",3,10,1,1],["#",5,10,1,1],["#",10,10,1,1],["#",12,10,1,1],["h",2,11,12,1]],"idle1":[["#",2,0,1,1],["#",13,0,1,1],["#",2,1,2,1],["#",12,1,2,1],["#",2,2,12,1],["#",2,3,12,1],["#",2,4,2,1],["o",4,4,1,1],["#",5,4,6,1],["o",11,4,1,1],["#",12,4,2,1],["s",15,4,1,1],["#",2,5,2,1],["o",4,5,1,1],["#",5,5,6,1],["o",11,5,1,1],["#",12,5,2,1],["#",15,5,1,1],["#",2,6,12,1],["#",15,6,1,1],["#",2,7,14,1],["#",2,8,12,1],["#",3,9,1,1],["#",5,9,1,1],["#",10,9,1,1],["#",12,9,1,1],["#",3,10,1,1],["#",5,10,1,1],["#",10,10,1,1],["#",12,10,1,1],["h",2,11,12,1]],"idle2":[["#",2,0,1,1],["#",13,0,1,1],["#",2,1,2,1],["#",12,1,2,1],["#",2,2,12,1],["#",2,3,12,1],["#",2,4,2,1],["o",4,4,1,1],["#",5,4,6,1],["o",11,4,1,1],["#",12,4,2,1],["s",15,4,1,1],["#",2,5,2,1],["o",4,5,1,1],["#",5,5,6,1],["o",11,5,1,1],["#",12,5,2,1],["#",15,5,1,1],["#",2,6,12,1],["#",15,6,1,1],["#",2,7,14,1],["#",2,8,12,1],["#",3,9,1,1],["#",5,9,1,1],["#",10,9,1,1],["#",12,9,1,1],["#",3,10,1,1],["#",5,10,1,1],["#",10,10,1,1],["#",12,10,1,1],["h",2,11,12,1]],"idle3":[["#",2,0,1,1],["#",13,0,1,1],["#",2,1,2,1],["#",12,1,2,1],["#",2,2,12,1],["#",2,3,12,1],["#",2,4,2,1],["o",4,4,1,1],["#",5,4,6,1],["o",11,4,1,1],["#",12,4,2,1],["#",15,4,1,1],["#",2,5,2,1],["o",4,5,1,1],["#",5,5,6,1],["o",11,5,1,1],["#",12,5,2,1],["#",15,5,1,1],["#",2,6,12,1],["s",14,6,1,1],["#",15,6,1,1],["#",2,7,13,1],["#",2,8,12,1],["#",3,9,1,1],["#",5,9,1,1],["#",10,9,1,1],["#",12,9,1,1],["#",3,10,1,1],["#",5,10,1,1],["#",10,10,1,1],["#",12,10,1,1],["h",2,11,12,1]],"blink":[["#",2,0,1,1],["#",13,0,1,1],["#",2,1,2,1],["#",12,1,2,1],["#",2,2,12,1],["#",2,3,12,1],["#",2,4,12,1],["s",15,4,1,1],["#",2,5,1,1],["s",3,5,2,1],["#",5,5,6,1],["s",11,5,2,1],["#",13,5,1,1],["#",15,5,1,1],["#",2,6,12,1],["#",15,6,1,1],["#",2,7,14,1],["#",2,8,12,1],["#",3,9,1,1],["#",5,9,1,1],["#",10,9,1,1],["#",12,9,1,1],["#",3,10,1,1],["#",5,10,1,1],["#",10,10,1,1],["#",12,10,1,1],["h",2,11,12,1]],"earL":[["#",13,0,1,1],["#",2,1,2,1],["#",12,1,2,1],["#",2,2,12,1],["#",2,3,12,1],["#",2,4,2,1],["o",4,4,1,1],["#",5,4,6,1],["o",11,4,1,1],["#",12,4,2,1],["s",15,4,1,1],["#",2,5,2,1],["o",4,5,1,1],["#",5,5,6,1],["o",11,5,1,1],["#",12,5,2,1],["#",15,5,1,1],["#",2,6,12,1],["#",15,6,1,1],["#",2,7,14,1],["#",2,8,12,1],["#",3,9,1,1],["#",5,9,1,1],["#",10,9,1,1],["#",12,9,1,1],["#",3,10,1,1],["#",5,10,1,1],["#",10,10,1,1],["#",12,10,1,1],["h",2,11,12,1]],"earR":[["#",2,0,1,1],["#",2,1,2,1],["#",12,1,2,1],["#",2,2,12,1],["#",2,3,12,1],["#",2,4,2,1],["o",4,4,1,1],["#",5,4,6,1],["o",11,4,1,1],["#",12,4,2,1],["s",15,4,1,1],["#",2,5,2,1],["o",4,5,1,1],["#",5,5,6,1],["o",11,5,1,1],["#",12,5,2,1],["#",15,5,1,1],["#",2,6,12,1],["#",15,6,1,1],["#",2,7,14,1],["#",2,8,12,1],["#",3,9,1,1],["#",5,9,1,1],["#",10,9,1,1],["#",12,9,1,1],["#",3,10,1,1],["#",5,10,1,1],["#",10,10,1,1],["#",12,10,1,1],["h",2,11,12,1]],"pet":[["#",2,1,1,1],["#",13,1,1,1],["#",2,2,12,1],["#",0,3,1,1],["#",2,3,12,1],["#",15,3,1,1],["#",0,4,1,1],["#",2,4,2,1],["o",4,4,1,1],["#",5,4,6,1],["o",11,4,1,1],["#",12,4,2,1],["#",15,4,1,1],["#",2,5,1,1],["o",3,5,1,1],["#",4,5,1,1],["o",5,5,1,1],["#",6,5,4,1],["o",10,5,1,1],["#",11,5,1,1],["o",12,5,1,1],["#",13,5,1,1],["#",15,5,1,1],["#",2,6,12,1],["#",15,6,1,1],["#",2,7,14,1],["#",2,8,12,1],["#",3,9,1,1],["#",5,9,1,1],["#",10,9,1,1],["#",12,9,1,1],["#",3,10,1,1],["#",5,10,1,1],["#",10,10,1,1],["#",12,10,1,1],["h",2,11,12,1]],"happy":[["#",2,1,1,1],["#",13,1,1,1],["#",2,2,12,1],["#",0,3,1,1],["#",2,3,12,1],["#",15,3,1,1],["#",0,4,1,1],["#",2,4,2,1],["o",4,4,1,1],["#",5,4,6,1],["o",11,4,1,1],["#",12,4,2,1],["#",15,4,1,1],["#",2,5,1,1],["o",3,5,1,1],["#",4,5,1,1],["o",5,5,1,1],["#",6,5,4,1],["o",10,5,1,1],["#",11,5,1,1],["o",12,5,1,1],["#",13,5,1,1],["#",15,5,1,1],["#",2,6,12,1],["#",15,6,1,1],["#",2,7,14,1],["#",2,8,12,1],["#",3,9,1,1],["#",5,9,1,1],["#",10,9,1,1],["#",12,9,1,1],["#",3,10,1,1],["#",5,10,1,1],["#",10,10,1,1],["#",12,10,1,1],["h",2,11,12,1]],"tilt":[["#",2,1,1,1],["#",13,1,1,1],["#",2,2,12,1],["#",2,3,11,1],["s",13,3,1,1],["#",2,4,11,1],["s",13,4,1,1],["#",2,5,2,1],["o",4,5,1,1],["#",5,5,6,1],["o",11,5,1,1],["#",12,5,1,1],["s",13,5,1,1],["#",14,5,2,1],["#",2,6,11,1],["s",13,6,1,1],["#",15,6,1,1],["#",2,7,11,1],["s",13,7,2,1],["#",15,7,1,1],["#",2,8,11,1],["s",13,8,1,1],["#",3,9,1,1],["#",5,9,1,1],["#",10,9,1,1],["#",12,9,1,1],["#",3,10,1,1],["#",5,10,1,1],["#",10,10,1,1],["#",12,10,1,1],["h",2,11,12,1]],"salute":[["#",2,0,1,1],["#",13,0,1,1],["#",2,1,2,1],["#",12,1,4,1],["#",2,2,14,1],["#",2,3,12,1],["#",2,4,2,1],["o",4,4,1,1],["#",5,4,6,1],["o",11,4,1,1],["#",12,4,2,1],["s",15,4,1,1],["#",2,5,1,1],["o",3,5,1,1],["#",4,5,1,1],["o",5,5,1,1],["#",6,5,4,1],["o",10,5,1,1],["#",11,5,1,1],["o",12,5,1,1],["#",13,5,1,1],["#",15,5,1,1],["#",2,6,12,1],["#",15,6,1,1],["#",2,7,14,1],["#",2,8,12,1],["#",3,9,1,1],["#",5,9,1,1],["#",10,9,1,1],["#",12,9,1,1],["#",3,10,1,1],["#",5,10,1,1],["#",10,10,1,1],["#",12,10,1,1],["h",2,11,12,1]],"wow":[["#",0,0,3,1],["#",13,0,3,1],["#",0,1,4,1],["#",12,1,4,1],["#",2,2,12,1],["#",2,3,12,1],["#",15,3,1,1],["#",2,4,1,1],["o",3,4,2,1],["#",5,4,6,1],["o",11,4,2,1],["#",13,4,3,1],["#",2,5,1,1],["o",3,5,2,1],["#",5,5,6,1],["o",11,5,2,1],["#",13,5,3,1],["#",2,6,12,1],["s",14,6,1,1],["#",15,6,1,1],["#",2,7,13,1],["#",2,8,12,1],["#",3,9,1,1],["#",5,9,1,1],["#",10,9,1,1],["#",12,9,1,1],["#",3,10,1,1],["#",5,10,1,1],["#",10,10,1,1],["#",12,10,1,1],["h",2,11,12,1]],"walkA":[["#",2,1,1,1],["#",13,1,1,1],["#",2,2,2,1],["#",12,2,2,1],["#",2,3,12,1],["#",2,4,12,1],["#",2,5,2,1],["o",4,5,1,1],["#",5,5,6,1],["o",11,5,1,1],["#",12,5,2,1],["s",15,5,1,1],["#",2,6,2,1],["o",4,6,1,1],["#",5,6,6,1],["o",11,6,1,1],["#",12,6,2,1],["#",15,6,1,1],["#",2,7,12,1],["#",15,7,1,1],["#",2,8,14,1],["#",2,9,12,1],["#",3,10,1,1],["#",10,10,1,1],["h",2,11,12,1]],"walkB":[["#",2,0,1,1],["#",13,0,1,1],["#",2,1,2,1],["#",12,1,2,1],["#",2,2,12,1],["#",2,3,12,1],["#",2,4,2,1],["o",4,4,1,1],["#",5,4,6,1],["o",11,4,1,1],["#",12,4,2,1],["s",15,4,1,1],["#",2,5,2,1],["o",4,5,1,1],["#",5,5,6,1],["o",11,5,1,1],["#",12,5,2,1],["#",15,5,1,1],["#",2,6,12,1],["#",15,6,1,1],["#",2,7,14,1],["#",2,8,12,1],["#",3,9,1,1],["#",5,9,1,1],["#",10,9,1,1],["#",12,9,1,1],["#",3,10,1,1],["#",5,10,1,1],["#",10,10,1,1],["#",12,10,1,1],["h",2,11,12,1]]}},"whale":{"width":20,"height":16,"minX":0,"minY":-5,"palette":{"#":"#4e6fff","o":"#141413","s":"#3450cf","U":"#e5f0ff","T":"#a8cbff","h":"rgba(20, 20, 19, 0.20)","B":"#5b8fb9","A":"#3d8bff","y":"#e8b64a"},"frames":{"idle0":[["#",3,6,10,1],["#",15,6,1,1],["#",18,6,1,1],["#",2,7,12,1],["#",15,7,4,1],["#",2,8,2,1],["o",4,8,1,1],["#",5,8,6,1],["o",11,8,1,1],["#",12,8,2,1],["#",16,8,2,1],["#",2,9,2,1],["o",4,9,1,1],["#",5,9,6,1],["o",11,9,1,1],["#",12,9,2,1],["#",15,9,3,1],["#",2,10,15,1],["s",1,11,1,1],["#",2,11,2,1],["U",4,11,8,1],["#",12,11,3,1],["s",15,11,1,1],["s",0,12,2,1],["#",2,12,1,1],["U",3,12,10,1],["#",13,12,1,1],["#",3,13,1,1],["U",4,13,8,1],["#",12,13,1,1],["T",4,14,8,1],["h",2,15,12,1]],"idle1":[["#",3,6,10,1],["#",15,6,1,1],["#",18,6,1,1],["#",2,7,12,1],["#",15,7,4,1],["#",2,8,2,1],["o",4,8,1,1],["#",5,8,6,1],["o",11,8,1,1],["#",12,8,2,1],["#",16,8,2,1],["#",2,9,2,1],["o",4,9,1,1],["#",5,9,6,1],["o",11,9,1,1],["#",12,9,2,1],["#",15,9,3,1],["#",2,10,15,1],["s",1,11,1,1],["#",2,11,2,1],["U",4,11,8,1],["#",12,11,3,1],["s",15,11,1,1],["s",0,12,2,1],["#",2,12,1,1],["U",3,12,10,1],["#",13,12,1,1],["#",3,13,1,1],["U",4,13,8,1],["#",12,13,1,1],["T",4,14,8,1],["h",2,15,12,1]],"idle2":[["#",3,6,10,1],["#",15,6,1,1],["#",18,6,1,1],["#",2,7,12,1],["#",15,7,4,1],["#",2,8,2,1],["o",4,8,1,1],["#",5,8,6,1],["o",11,8,1,1],["#",12,8,2,1],["#",16,8,2,1],["#",2,9,2,1],["o",4,9,1,1],["#",5,9,6,1],["o",11,9,1,1],["#",12,9,2,1],["#",15,9,3,1],["#",2,10,15,1],["s",1,11,1,1],["#",2,11,2,1],["U",4,11,8,1],["#",12,11,3,1],["s",15,11,1,1],["s",0,12,2,1],["#",2,12,1,1],["U",3,12,10,1],["#",13,12,1,1],["#",3,13,1,1],["U",4,13,8,1],["#",12,13,1,1],["T",4,14,8,1],["h",2,15,12,1]],"idle3":[["#",3,6,10,1],["#",2,7,12,1],["#",16,7,1,1],["#",19,7,1,1],["#",2,8,2,1],["o",4,8,1,1],["#",5,8,6,1],["o",11,8,1,1],["#",12,8,2,1],["#",15,8,4,1],["#",2,9,2,1],["o",4,9,1,1],["#",5,9,6,1],["o",11,9,1,1],["#",12,9,2,1],["#",15,9,3,1],["#",2,10,15,1],["s",1,11,1,1],["#",2,11,2,1],["U",4,11,8,1],["#",12,11,3,1],["s",15,11,1,1],["s",0,12,2,1],["#",2,12,1,1],["U",3,12,10,1],["#",13,12,1,1],["#",3,13,1,1],["U",4,13,8,1],["#",12,13,1,1],["T",4,14,8,1],["h",2,15,12,1]],"blink":[["#",3,6,10,1],["#",15,6,1,1],["#",18,6,1,1],["#",2,7,12,1],["#",15,7,4,1],["#",2,8,12,1],["#",16,8,2,1],["#",2,9,1,1],["s",3,9,2,1],["#",5,9,6,1],["s",11,9,2,1],["#",13,9,1,1],["#",15,9,3,1],["#",2,10,15,1],["s",1,11,1,1],["#",2,11,2,1],["U",4,11,8,1],["#",12,11,3,1],["s",15,11,1,1],["s",0,12,2,1],["#",2,12,1,1],["U",3,12,10,1],["#",13,12,1,1],["#",3,13,1,1],["U",4,13,8,1],["#",12,13,1,1],["T",4,14,8,1],["h",2,15,12,1]],"happy":[["B",5,0,1,1],["B",10,0,1,1],["B",4,1,1,1],["A",6,1,1,1],["A",9,1,1,1],["B",11,1,1,1],["A",6,2,1,1],["B",7,2,1,1],["B",9,2,1,1],["A",10,2,1,1],["A",7,3,2,1],["B",7,4,1,1],["A",8,4,1,1],["A",7,5,2,1],["#",3,6,10,1],["#",15,6,1,1],["#",18,6,1,1],["#",2,7,12,1],["#",15,7,4,1],["#",2,8,2,1],["o",4,8,1,1],["#",5,8,6,1],["o",11,8,1,1],["#",12,8,2,1],["#",16,8,2,1],["s",0,9,2,1],["#",2,9,1,1],["o",3,9,1,1],["#",4,9,1,1],["o",5,9,1,1],["#",6,9,4,1],["o",10,9,1,1],["#",11,9,1,1],["o",12,9,1,1],["#",13,9,1,1],["s",14,9,2,1],["#",16,9,2,1],["s",1,10,1,1],["#",2,10,12,1],["s",14,10,1,1],["#",15,10,2,1],["#",2,11,2,1],["U",4,11,8,1],["#",12,11,3,1],["s",15,11,1,1],["#",2,12,1,1],["U",3,12,10,1],["#",13,12,1,1],["#",3,13,1,1],["U",4,13,8,1],["#",12,13,1,1],["T",4,14,8,1],["h",2,15,12,1]],"happy0":[["B",6,2,1,1],["B",9,2,1,1],["A",7,3,2,1],["B",7,4,1,1],["A",8,4,1,1],["A",7,5,2,1],["#",15,5,1,1],["#",18,5,1,1],["#",3,6,10,1],["#",15,6,4,1],["#",2,7,12,1],["#",15,7,3,1],["#",2,8,2,1],["o",4,8,1,1],["#",5,8,6,1],["o",11,8,1,1],["#",12,8,5,1],["s",0,9,2,1],["#",2,9,1,1],["o",3,9,1,1],["#",4,9,1,1],["o",5,9,1,1],["#",6,9,4,1],["o",10,9,1,1],["#",11,9,1,1],["o",12,9,1,1],["#",13,9,1,1],["s",14,9,2,1],["s",1,10,1,1],["#",2,10,12,1],["s",14,10,2,1],["#",2,11,2,1],["U",4,11,8,1],["#",12,11,2,1],["#",2,12,1,1],["U",3,12,10,1],["#",13,12,1,1],["#",3,13,1,1],["U",4,13,8,1],["#",12,13,1,1],["T",4,14,8,1],["h",2,15,12,1]],"spout0":[["B",6,2,1,1],["B",9,2,1,1],["A",7,3,2,1],["B",7,4,1,1],["A",8,4,1,1],["A",7,5,2,1],["#",15,5,1,1],["#",18,5,1,1],["#",3,6,10,1],["#",15,6,4,1],["s",0,7,2,1],["#",2,7,12,1],["s",14,7,2,1],["#",16,7,2,1],["s",1,8,1,1],["#",2,8,2,1],["o",4,8,1,1],["#",5,8,6,1],["o",11,8,1,1],["#",12,8,2,1],["s",14,8,1,1],["#",15,8,2,1],["#",2,9,1,1],["o",3,9,1,1],["#",4,9,1,1],["o",5,9,1,1],["#",6,9,4,1],["o",10,9,1,1],["#",11,9,1,1],["o",12,9,1,1],["#",13,9,3,1],["#",2,10,13,1],["s",15,10,1,1],["#",2,11,2,1],["U",4,11,8,1],["#",12,11,2,1],["#",2,12,1,1],["U",3,12,10,1],["#",13,12,1,1],["#",3,13,1,1],["U",4,13,8,1],["#",12,13,1,1],["T",4,14,8,1],["h",2,15,12,1]],"spout1":[["B",5,0,1,1],["B",10,0,1,1],["B",4,1,1,1],["A",6,1,1,1],["A",9,1,1,1],["B",11,1,1,1],["A",6,2,1,1],["B",7,2,1,1],["B",9,2,1,1],["A",10,2,1,1],["A",7,3,2,1],["B",7,4,1,1],["A",8,4,1,1],["A",7,5,2,1],["#",15,5,1,1],["#",18,5,1,1],["#",15,6,4,1],["#",15,7,3,1],["s",3,8,1,1],["o",4,8,1,1],["s",5,8,6,1],["o",11,8,1,1],["s",12,8,1,1],["#",14,8,3,1],["s",0,9,2,1],["#",2,9,1,1],["o",3,9,1,1],["#",4,9,1,1],["o",5,9,1,1],["#",6,9,4,1],["o",10,9,1,1],["#",11,9,1,1],["o",12,9,1,1],["#",13,9,1,1],["s",14,9,2,1],["s",1,10,1,1],["#",2,10,12,1],["s",14,10,2,1],["#",1,11,14,1],["#",1,12,2,1],["U",3,12,10,1],["#",13,12,2,1],["#",2,13,1,1],["U",3,13,10,1],["#",13,13,1,1],["T",3,14,10,1],["h",2,15,12,1]],"spout2":[["B",5,0,1,1],["B",10,0,1,1],["A",4,1,1,1],["A",11,1,1,1],["B",3,2,1,1],["B",7,2,2,1],["B",12,2,1,1],["A",7,3,2,1],["B",4,4,1,1],["B",7,4,1,1],["A",8,4,1,1],["B",11,4,1,1],["A",7,5,2,1],["#",15,5,1,1],["#",18,5,1,1],["#",3,6,10,1],["#",15,6,4,1],["s",0,7,2,1],["#",2,7,12,1],["s",14,7,2,1],["#",16,7,2,1],["s",1,8,1,1],["#",2,8,2,1],["o",4,8,1,1],["#",5,8,6,1],["o",11,8,1,1],["#",12,8,2,1],["s",14,8,1,1],["#",15,8,2,1],["#",2,9,1,1],["o",3,9,1,1],["#",4,9,1,1],["o",5,9,1,1],["#",6,9,4,1],["o",10,9,1,1],["#",11,9,1,1],["o",12,9,1,1],["#",13,9,3,1],["#",2,10,13,1],["s",15,10,1,1],["#",2,11,2,1],["U",4,11,8,1],["#",12,11,2,1],["#",2,12,1,1],["U",3,12,10,1],["#",13,12,1,1],["#",3,13,1,1],["U",4,13,8,1],["#",12,13,1,1],["T",4,14,8,1],["h",2,15,12,1]],"wow0":[["#",15,5,1,1],["#",18,5,1,1],["#",3,6,10,1],["#",15,6,4,1],["s",0,7,2,1],["#",2,7,12,1],["s",14,7,2,1],["#",16,7,2,1],["s",1,8,1,1],["#",2,8,1,1],["o",3,8,2,1],["#",5,8,6,1],["o",11,8,2,1],["#",13,8,1,1],["s",14,8,1,1],["#",15,8,2,1],["#",2,9,1,1],["o",3,9,2,1],["#",5,9,6,1],["o",11,9,2,1],["#",13,9,3,1],["#",2,10,13,1],["s",15,10,1,1],["#",2,11,2,1],["U",4,11,8,1],["#",12,11,2,1],["#",2,12,1,1],["U",3,12,10,1],["#",13,12,1,1],["#",3,13,1,1],["U",4,13,8,1],["#",12,13,1,1],["T",4,14,8,1],["h",2,15,12,1]],"wow1":[["#",15,5,1,1],["#",18,5,1,1],["#",3,6,10,1],["#",15,6,4,1],["s",0,7,2,1],["#",2,7,12,1],["s",14,7,2,1],["#",16,7,2,1],["s",1,8,1,1],["#",2,8,1,1],["o",3,8,2,1],["#",5,8,6,1],["o",11,8,2,1],["#",13,8,1,1],["s",14,8,1,1],["#",15,8,2,1],["#",2,9,1,1],["o",3,9,2,1],["#",5,9,6,1],["o",11,9,2,1],["#",13,9,3,1],["#",2,10,13,1],["s",15,10,1,1],["#",2,11,2,1],["U",4,11,8,1],["#",12,11,2,1],["#",2,12,1,1],["U",3,12,10,1],["#",13,12,1,1],["#",3,13,1,1],["U",4,13,8,1],["#",12,13,1,1],["T",4,14,8,1],["h",2,15,12,1]],"salute":[["y",7,0,1,1],["y",7,1,1,1],["#",3,6,10,1],["#",15,6,1,1],["#",18,6,1,1],["#",2,7,12,1],["#",15,7,4,1],["#",2,8,2,1],["o",4,8,1,1],["#",5,8,6,1],["o",11,8,1,1],["#",12,8,2,1],["#",16,8,2,1],["#",2,9,1,1],["o",3,9,1,1],["#",4,9,1,1],["o",5,9,1,1],["#",6,9,4,1],["o",10,9,1,1],["#",11,9,1,1],["o",12,9,1,1],["#",13,9,1,1],["s",14,9,2,1],["#",16,9,2,1],["#",2,10,13,1],["s",15,10,1,1],["#",16,10,1,1],["#",2,11,2,1],["U",4,11,8,1],["#",12,11,3,1],["s",15,11,1,1],["#",2,12,1,1],["U",3,12,10,1],["#",13,12,1,1],["#",3,13,1,1],["U",4,13,8,1],["#",12,13,1,1],["T",4,14,8,1],["h",2,15,12,1]],"pet":[["B",5,0,1,1],["B",10,0,1,1],["B",4,1,1,1],["A",6,1,1,1],["A",9,1,1,1],["B",11,1,1,1],["A",6,2,1,1],["B",7,2,1,1],["B",9,2,1,1],["A",10,2,1,1],["A",7,3,2,1],["B",7,4,1,1],["A",8,4,1,1],["A",7,5,2,1],["#",3,6,10,1],["#",15,6,1,1],["#",18,6,1,1],["#",2,7,12,1],["#",15,7,4,1],["#",2,8,2,1],["o",4,8,1,1],["#",5,8,6,1],["o",11,8,1,1],["#",12,8,2,1],["#",16,8,2,1],["s",0,9,2,1],["#",2,9,1,1],["o",3,9,1,1],["#",4,9,1,1],["o",5,9,1,1],["#",6,9,4,1],["o",10,9,1,1],["#",11,9,1,1],["o",12,9,1,1],["#",13,9,1,1],["s",14,9,2,1],["#",16,9,2,1],["s",1,10,1,1],["#",2,10,12,1],["s",14,10,1,1],["#",15,10,2,1],["#",2,11,2,1],["U",4,11,8,1],["#",12,11,3,1],["s",15,11,1,1],["#",2,12,1,1],["U",3,12,10,1],["#",13,12,1,1],["#",3,13,1,1],["U",4,13,8,1],["#",12,13,1,1],["T",4,14,8,1],["h",2,15,12,1]]}}}};
    var FRAME_SVG_CACHE = {};

    var CAT_LINES = ["喵～", "摸鱼中，别告诉鲸鱼…", "再点一下？", "37 是质数喵。", "抓到一颗星星！", "爪爪在这里。", "叠高高！"];
    var WHALE_LINES = ["噗噜～", "我在呢。", "37！", "水波护盾，展开！", "鲸喜！", "一起点亮点什么吧。", "慢慢来，我等你。"];

    var CSS = `
#dsh-comp37-layer { position: fixed !important; inset: 0 !important; pointer-events: none !important; overflow: visible !important; z-index: 25 !important; font-family: "Microsoft YaHei", "PingFang SC", "Segoe UI", sans-serif; }
#dsh-comp37-layer * { box-sizing: border-box; }
#dsh-comp37-layer .comp37-fluid { display: none !important; }
#dsh-comp37-layer .comp37-cursor { position: fixed !important; inset: 0 !important; width: 100vw; height: 100vh; display: block; pointer-events: none !important; z-index: 1; }
#dsh-comp37-layer .comp37-pet { position: absolute; left: 0; top: 0; pointer-events: auto; cursor: grab; user-select: none; -webkit-user-select: none; touch-action: none; will-change: transform; z-index: 2; filter: drop-shadow(0 3px 2px rgba(8,10,40,.32)); }
#dsh-comp37-layer .comp37-pet.is-dragging { cursor: grabbing; z-index: 6; filter: drop-shadow(0 10px 8px rgba(8,10,40,.42)); }
#dsh-comp37-layer .comp37-pet.is-top { z-index: 4; }
#dsh-comp37-layer .comp37-inner { position: relative; width: 100%; height: 100%; transform-origin: 50% 100%; will-change: transform; }
#dsh-comp37-layer .comp37-sprite { display: block; width: 100%; height: 100%; overflow: visible; shape-rendering: crispEdges; image-rendering: pixelated; }
#dsh-comp37-layer .comp37-tail { transform-box: fill-box; }
#dsh-comp37-layer .comp37-eyes { transform-box: fill-box; transform-origin: 50% 50%; animation: comp37Blink 4.6s infinite; }
#dsh-comp37-layer .comp37-spout { transform-box: fill-box; transform-origin: 50% 100%; opacity: .58; }
#dsh-comp37-layer .comp37-pet[data-kind="cat"] .comp37-tail { transform-origin: 0% 100%; animation: comp37Tail 1.15s ease-in-out infinite alternate; }
#dsh-comp37-layer .comp37-pet[data-kind="whale"] .comp37-tail { transform-origin: 100% 100%; animation: comp37WhaleTail 1.35s ease-in-out infinite alternate; }
#dsh-comp37-layer .comp37-pet[data-kind="whale"] .comp37-eyes { animation-delay: -1.7s; }

/* base idle */
#dsh-comp37-layer .comp37-pet[data-kind="cat"] .comp37-inner { animation: comp37IdleCat 2.7s ease-in-out infinite; }
#dsh-comp37-layer .comp37-pet[data-kind="whale"] .comp37-inner { animation: comp37IdleWhale 2.1s ease-in-out infinite alternate; }
/* working for the agent (declared before typing / one-shots so those win when both are present) */
#dsh-comp37-layer .comp37-pet.is-working .comp37-inner { animation: comp37Work 1.35s steps(3,end) infinite alternate; }
#dsh-comp37-layer .comp37-pet.is-working[data-kind="whale"] .comp37-spout { animation: comp37Spout .9s steps(2,end) infinite alternate; opacity: .95; }
#dsh-comp37-layer .comp37-pet.is-working[data-kind="cat"] .comp37-tail { animation-duration: .55s; }
/* typing / punctuation / one-shots */
#dsh-comp37-layer .comp37-pet.is-typing .comp37-inner { animation: comp37Type .23s steps(2,end) infinite alternate; }
#dsh-comp37-layer .comp37-pet.is-typing[data-kind="whale"] .comp37-spout { animation: comp37Spout .48s steps(2,end) infinite alternate; opacity: 1; }
#dsh-comp37-layer .comp37-pet.is-happy .comp37-inner { animation: comp37Happy .56s ease-out both; }
#dsh-comp37-layer .comp37-pet.is-salute .comp37-inner { animation: comp37Salute .72s ease-out both; }
#dsh-comp37-layer .comp37-pet.is-salute[data-kind="whale"] .comp37-spout,
#dsh-comp37-layer .comp37-pet.is-happy[data-kind="whale"] .comp37-spout,
#dsh-comp37-layer .comp37-pet.is-cheer[data-kind="whale"] .comp37-spout,
#dsh-comp37-layer .comp37-pet.is-startle[data-kind="whale"] .comp37-spout { animation: comp37Spout .42s steps(2,end) infinite alternate; opacity: 1; }
#dsh-comp37-layer .comp37-pet.is-tilt .comp37-inner { animation: comp37Tilt .84s ease-out both; }
#dsh-comp37-layer .comp37-pet.is-startle .comp37-inner { animation: comp37Startle .72s ease-out both; }
#dsh-comp37-layer .comp37-pet.is-pounce .comp37-inner { animation: comp37Pounce .24s steps(2,end) infinite alternate; }
#dsh-comp37-layer .comp37-pet.is-cheer .comp37-inner { animation: comp37Cheer .78s ease-out both; }
/* stack: cat rides the whale */
#dsh-comp37-layer .comp37-pet.is-stacked-under .comp37-inner { animation: comp37Hold .32s ease-out both !important; }
#dsh-comp37-layer .comp37-pet.is-stacked-top .comp37-inner { animation: comp37Wobble 1.05s steps(4,end) infinite alternate !important; }

/* pixel speech bubble */
/* 8-bit sticky-note speech balloon: cream/ice paper, navy pixel frame, hard offset shadow, stepped pixel tail. */
#dsh-comp37-layer .comp37-bubble { position: absolute; left: 50%; bottom: 100%; margin-bottom: 5px; transform: translateX(-50%) translateY(4px); transform-origin: 50% 100%; opacity: 0; pointer-events: none; white-space: nowrap; padding: 5px 10px 6px; border-radius: 2px; background: #fff2c9; color: #2a2250; font-family: "Microsoft YaHei","PingFang SC","Segoe UI",monospace; font-size: 12.5px; font-weight: 800; line-height: 1.25; letter-spacing: .35px; text-shadow: 0 1px 0 rgba(255,255,255,.55); border: 2px solid #1b2052; box-shadow: inset 0 0 0 2px rgba(255,255,255,.42), 3px 3px 0 rgba(12,12,42,.62); transition: opacity .1s steps(2,end), transform .12s steps(2,end); z-index: 10; }
#dsh-comp37-layer .comp37-bubble:after { content: ""; position: absolute; left: 50%; bottom: -7px; width: 10px; height: 7px; margin-left: -5px; background: #1b2052; clip-path: polygon(0 0, 100% 0, 100% 34%, 68% 34%, 68% 67%, 36% 67%, 36% 100%, 0 100%); }
#dsh-comp37-layer .comp37-bubble:before { content: ""; position: absolute; inset: 2px; border-radius: 1px; border-top: 1px solid rgba(255,255,255,.65); pointer-events: none; }
#dsh-comp37-layer .comp37-pet[data-kind="whale"] .comp37-bubble { background: #e5f7ff; border-color: #13204c; color: #12305a; text-shadow: 0 1px 0 rgba(255,255,255,.7); box-shadow: inset 0 0 0 2px rgba(255,255,255,.5), 3px 3px 0 rgba(8,18,48,.58); }
#dsh-comp37-layer .comp37-pet[data-kind="whale"] .comp37-bubble:after { background: #13204c; }
#dsh-comp37-layer .comp37-pet[data-kind="whale"] .comp37-bubble { bottom: calc(100% - 13px); }
#dsh-comp37-layer .comp37-bubble.is-on { opacity: 1; transform: translateX(-50%) translateY(0); }

/* particles */
#dsh-comp37-layer .comp37-fx { position: absolute; left: 0; top: 0; pointer-events: none; z-index: 8; will-change: transform; }
#dsh-comp37-layer .comp37-fx-inner { will-change: transform, opacity; }
#dsh-comp37-layer .comp37-fx-inner svg { display: block; width: 100%; height: 100%; shape-rendering: crispEdges; overflow: visible; }
#dsh-comp37-layer .comp37-fx.heart .comp37-fx-inner { animation: comp37Heart .98s steps(6,end) forwards; }
#dsh-comp37-layer .comp37-fx.spark .comp37-fx-inner { animation: comp37Sparkle .72s steps(6,end) forwards; }

@keyframes comp37IdleCat { 0%,100% { transform: translateY(0) scaleY(1); } 50% { transform: translateY(-1px) scaleY(1.028); } }
@keyframes comp37IdleWhale { from { transform: translateY(0); } to { transform: translateY(-2px); } }
@keyframes comp37Tail { from { transform: rotate(-7deg); } to { transform: rotate(8deg); } }
@keyframes comp37WhaleTail { from { transform: rotate(-5deg); } to { transform: rotate(6deg); } }
@keyframes comp37Blink { 0%, 91%, 100% { transform: scaleY(1); } 94%, 97% { transform: scaleY(.08); } }
@keyframes comp37Spout { from { transform: scale(.88) translateY(1px); } to { transform: scale(1.12) translateY(-3px); } }
@keyframes comp37Work { from { transform: translateX(-2px) translateY(0); } to { transform: translateX(2px) translateY(-2px); } }
@keyframes comp37Type { from { transform: translateY(0) scaleY(1); } to { transform: translateY(-3px) scaleY(1.045); } }
@keyframes comp37Happy { 0% { transform: scale(1); } 25% { transform: scale(1.16,.82); } 55% { transform: scale(.93,1.1) translateY(-6px); } 80% { transform: scale(1.04,.97); } 100% { transform: scale(1); } }
@keyframes comp37Salute { 0% { transform: translateY(0) scale(1); } 28% { transform: translateY(-8px) rotate(-4deg) scale(1.04,.96); } 55% { transform: translateY(0) rotate(1deg) scale(1.03,.97); } 75% { transform: translateY(-3px); } 100% { transform: translateY(0) scale(1); } }
@keyframes comp37Tilt { 0% { transform: rotate(0); } 22% { transform: rotate(-15deg) translateY(-2px); } 62% { transform: rotate(-11deg); } 100% { transform: rotate(0); } }
@keyframes comp37Startle { 0% { transform: translateY(0) scale(1); } 20% { transform: translateY(-10px) scale(1.05,.96); } 48% { transform: translateY(0) scale(.97,1.04); } 72% { transform: translateY(-3px); } 100% { transform: translateY(0); } }
@keyframes comp37Pounce { from { transform: translateY(0) rotate(2deg); } to { transform: translateY(-4px) rotate(-5deg); } }
@keyframes comp37Cheer { 0% { transform: translateY(0) scale(1); } 20% { transform: translateY(4px) scale(1.09,.9); } 48% { transform: translateY(-15px) rotate(-4deg) scale(.96,1.05); } 72% { transform: translateY(0) rotate(2deg) scale(1.05,.95); } 100% { transform: translateY(0) scale(1); } }
@keyframes comp37Hold { from { transform: scaleY(1); } to { transform: scaleY(.92); } }
@keyframes comp37Wobble { from { transform: rotate(-2.6deg) translateY(0); } to { transform: rotate(2.8deg) translateY(-1.5px); } }
@keyframes comp37Heart { 0% { opacity: 0; transform: translateY(2px) scale(.5); } 18% { opacity: 1; transform: translateY(-4px) scale(1.08); } 100% { opacity: 0; transform: translateY(-34px) scale(.82); } }
@keyframes comp37Sparkle { 0% { opacity: 0; transform: translate(-50%,-50%) scale(.3) rotate(0deg); } 25% { opacity: 1; transform: translate(-50%,-50%) scale(1.05) rotate(20deg); } 100% { opacity: 0; transform: translate(-50%,-95%) scale(.5) rotate(80deg); } }

@media (prefers-reduced-motion: reduce) {
  #dsh-comp37-layer .comp37-inner,
  #dsh-comp37-layer .comp37-tail,
  #dsh-comp37-layer .comp37-eyes,
  #dsh-comp37-layer .comp37-spout,
  #dsh-comp37-layer .comp37-fx-inner { animation: none !important; }
  #dsh-comp37-layer .comp37-fx { display: none !important; }
  #dsh-comp37-layer .comp37-bubble { transition: none; }
}
`;

    /* Pixel frames baked from Obsidian Prism's own clawd-mascot rig (GPL-3.0-only, see NOTICE).
       Each frame is a list of single-colour pixel runs; render them as crisp SVG rects. */
    function svgForFrame(kind, name) {
      var cacheKey = kind + ":" + name;
      if (FRAME_SVG_CACHE[cacheKey]) return FRAME_SVG_CACHE[cacheKey];
      var k = PRISM.frames[kind];
      var px = PRISM.px;
      var rects = (k.frames[name] || k.frames.idle0);
      var out = "";
      for (var i = 0; i < rects.length; i++) {
        var r = rects[i];
        out += '<rect x="' + (r[1] * px) + '" y="' + (r[2] * px) + '" width="' + (r[3] * px) + '" height="' + (r[4] * px) + '" fill="' + (k.palette[r[0]] || "#ff00ff") + '"/>';
      }
      var w = k.width * px, h = k.height * px;
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" class="comp37-sprite" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" shape-rendering="crispEdges">' + out + '</svg>';
      FRAME_SVG_CACHE[cacheKey] = svg;
      return svg;
    }

    var HEART_SVG = (function () {
      var rows = [".RR.RR.", "RRRRRRR", "RRRRRRR", ".RRRRR.", "..RRR..", "...R..."];
      var colors = { R: "#ff6f9f", L: "#ffd0de" };
      var out = [];
      for (var y = 0; y < rows.length; y++) for (var x = 0; x < rows[y].length; x++) {
        var ch = rows[y][x];
        if (ch !== ".") out.push('<rect x="' + (x * 3) + '" y="' + (y * 3) + '" width="3" height="3" fill="' + colors[ch] + '"/>');
      }
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 18" width="21" height="18" shape-rendering="crispEdges">' + out.join("") + '</svg>';
    })();

    var SPARK_SVG = (function () {
      var rects = [[2, 0, 1, 5], [0, 2, 5, 1], [2, 2, 1, 1]];
      var out = "";
      for (var i = 0; i < rects.length; i++) {
        var r = rects[i];
        out += '<rect x="' + (r[0] * 3) + '" y="' + (r[1] * 3) + '" width="' + (r[2] * 3) + '" height="' + (r[3] * 3) + '" fill="' + (i === 2 ? "#fff7d6" : "#ffd36e") + '"/>';
      }
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15 15" width="15" height="15" shape-rendering="crispEdges">' + out + '</svg>';
    })();

    var BLANK_SKIP = [
      "a[href]", "area[href]", "button", "input", "textarea", "select", "option", "optgroup", "summary", "label", "fieldset",
      "[contenteditable='']", "[contenteditable='true']", "[contenteditable='plaintext-only']",
      "[role='button']", "[role='link']", "[role='menuitem']", "[role='menuitemcheckbox']", "[role='menuitemradio']",
      "[role='tab']", "[role='checkbox']", "[role='radio']", "[role='switch']", "[role='combobox']", "[role='option']",
      "[role='slider']", "[role='spinbutton']", "[role='textbox']", "[role='searchbox']", "[role='dialog']",
      "[role='alertdialog']", "[role='menu']", "[role='menubar']", "[role='listbox']", "[role='tree']", "[role='treeitem']",
      "[role='tooltip']", "[role='status']", "[role='alert']", "[role='progressbar']",
      "[data-composer-card]", "[data-composer-overlay]",
      "p", "span", "h1", "h2", "h3", "h4", "h5", "h6", "li", "ul", "ol", "dl", "dt", "dd", "pre", "code", "kbd", "samp",
      "table", "thead", "tbody", "tfoot", "tr", "td", "th", "blockquote", "figure", "figcaption",
      "img", "picture", "svg", "canvas", "video", "audio", "math"
    ].join(",");

    function install(ctx) {
      ctx.effect(function () {
        var doc = document;
        var view = doc.defaultView || window;
        var reduceMotion = !!(view.matchMedia && view.matchMedia("(prefers-reduced-motion: reduce)").matches);

        var oldLayer = doc.getElementById(LAYER_ID);
        if (oldLayer) oldLayer.remove();
        var oldStyle = doc.getElementById(STYLE_ID);
        if (oldStyle) oldStyle.remove();

        var style = doc.createElement("style");
        style.id = STYLE_ID;
        style.textContent = CSS;
        doc.head.appendChild(style);

        var layer = doc.createElement("div");
        layer.id = LAYER_ID;
        layer.setAttribute("data-comp37-ready", VERSION);
        doc.body.appendChild(layer);

        /* Magnetic-fluid rim: a pointer-events:none canvas in the same overlay, under the pets. */
        var fluidCanvas = doc.createElement("canvas");
        fluidCanvas.className = "comp37-fluid";
        fluidCanvas.setAttribute("aria-hidden", "true");
        if (reduceMotion) fluidCanvas.style.display = "none";
        layer.appendChild(fluidCanvas);
        var fctx = fluidCanvas.getContext("2d");
        var fw = 0, fh = 0, fdpr = 0;
        /* Real-time cursor charm: a tiny three-body orrery resting just below the pointer. */
        var cursorCanvas = doc.createElement("canvas");
        cursorCanvas.className = "comp37-cursor";
        cursorCanvas.setAttribute("aria-hidden", "true");
        layer.appendChild(cursorCanvas);
        var cctx = cursorCanvas.getContext("2d");
        var cw = 0, chh = 0, cdpr = 0;
        var cursorPos = { x: 0, y: 0, init: false };
        var cursorTrail = [];
        var cursorLastAt = 0;
        var pointer = { x: 0, y: 0, inside: false };
        var FLUID_N = 44;
        var fluidParts = [];
        for (var fi = 0; fi < FLUID_N; fi++) {
          fluidParts.push({
            base: fi / FLUID_N * Math.PI * 2, phase: fi * 2.399, tier: fi % 3,
            r: 0.84 + 0.26 * Math.sin(fi * 1.7), ox: 0, oy: 0, vx: 0, vy: 0,
            _bx: 0, _by: 0, _px: 0, _py: 0, _s: 0
          });
        }
        function onFluidPointerMove(ev) {
          if (typeof ev.clientX === "number" && typeof ev.clientY === "number") {
            pointer.x = ev.clientX; pointer.y = ev.clientY; pointer.inside = true;
          }
        }
        function onFluidPointerLeave() { pointer.inside = false; }
        view.addEventListener("pointermove", onFluidPointerMove, { capture: true, passive: true });
        doc.documentElement.addEventListener("pointerleave", onFluidPointerLeave, true);

        var timers = {};
        var timerSeq = 0;
        function later(fn, ms) {
          var id = ++timerSeq;
          timers[id] = view.setTimeout(function () { delete timers[id]; if (!dead) fn(); }, ms);
          return id;
        }
        function cancelLater(id) { if (id && timers[id]) { view.clearTimeout(timers[id]); delete timers[id]; } }

        function makePet(kind, title) {
          var def = PRISM.frames[kind];
          var w = def.width * PRISM.px, h = def.height * PRISM.px;
          var el = doc.createElement("div");
          el.className = "comp37-pet";
          el.setAttribute("data-kind", kind);
          el.setAttribute("data-comp37-pet", kind);
          el.title = title;
          el.style.width = w + "px";
          el.style.height = h + "px";
          el.innerHTML = '<div class="comp37-bubble" aria-live="polite"></div><div class="comp37-inner">' + svgForFrame(kind, "idle0") + '</div>';
          layer.appendChild(el);
          return {
            kind: kind, el: el, bubble: el.querySelector(".comp37-bubble"), inner: el.querySelector(".comp37-inner"),
            frameName: "idle0", blinkUntil: 0, nextBlink: 0,
            w: w, h: h, x: 0, y: 0, homeX: 0, homeY: 0, ready: false,
            dragging: false, down: false, moved: false, pointerId: -1, offX: 0, offY: 0,
            pounceUntil: 0, pounceTx: 0, pounceTy: 0, bubbleTimer: 0, custom: null, lastClickAt: 0,
            vx: 0, vy: 0, rest: "rim", restDx: 0
          };
        }

        var whale = makePet("whale", "鲸团子 · 泡泡（可沿输入框上沿拖动，松手就停在那；拖到紫猫旁会碰头；双击回左上角）");
        var cat = makePet("cat", "紫猫 · 阿紫（可沿输入框上沿拖动，松手就停在那；拖到鲸鱼头顶会叠高高；双击回右上角）");
        var list = [whale, cat];

        /* Dropped positions stick (and survive reloads): stored relative to the composer card top-left. */
        var POS_KEY = "dsh-comp37:positions:v1";
        function loadStoredPositions() {
          try {
            var raw = view.localStorage.getItem(POS_KEY);
            if (!raw) return {};
            var obj = JSON.parse(raw);
            return obj && typeof obj === "object" ? obj : {};
          } catch (e) { return {}; }
        }
        function savePositions() {
          try {
            var out = {};
            var rect = state.lastRect;
            function rxOf(p) {
              var rx = rect ? (p.x - rect.left) : (p.custom ? p.custom.rx : 0);
              return Math.round(rx * 10) / 10;
            }
            list.forEach(function (p) {
              var rec = null;
              if (p.custom) rec = { rx: rxOf(p) };
              if (p.rest && p.rest !== "rim") {
                if (!rec) rec = { rx: rxOf(p) };
                rec.on = p.rest;
              }
              if (rec) out[p.kind] = rec;
            });
            /* the supporting pet also needs a saved rx so the tower can be rebuilt after reload */
            list.forEach(function (p) {
              var supports = list.some(function (q) { return q.rest === p.kind; });
              if (supports && !out[p.kind]) out[p.kind] = { rx: rxOf(p) };
            });
            view.localStorage.setItem(POS_KEY, JSON.stringify(out));
          } catch (e) {}
        }
        (function restorePositions() {
          var saved = loadStoredPositions();
          var pending = {};
          list.forEach(function (p) {
            var s = saved[p.kind];
            if (s && typeof s.rx === "number" && isFinite(s.rx)) {
              p.custom = { rx: s.rx };
              if (s.on === "cat" || s.on === "whale") pending[p.kind] = s.on;
            }
          });
          list.forEach(function (p) {
            var on = pending[p.kind];
            if (!on || on === p.kind || pending[on] === p.kind) return;
            var other = petByKind(on);
            if (other && other.custom && p.custom) {
              p.pendingRest = on;
              p.pendingRestDx = p.custom.rx - other.custom.rx;
            }
          });
        })();

        /* Original rig poses drive the pixel frames; our CSS still handles bounces / squash. */
        function setPetFrame(p, name) {
          var frames = PRISM.frames[p.kind].frames;
          if (!frames[name]) name = "idle0";
          if (p.frameName === name) return;
          p.frameName = name;
          p.inner.innerHTML = svgForFrame(p.kind, name);
        }
        function frameFor(p, now) {
          var cl = p.el.classList;
          if (p.kind === "cat") {
            if (cl.contains("is-tilt")) return "tilt";
            if (cl.contains("is-salute")) return "salute";
            if (cl.contains("is-cheer")) return "happy";
            if (cl.contains("is-happy")) return "pet";
            if (cl.contains("is-startle")) return "wow";
            if (cl.contains("is-pounce")) return Math.floor(now / 85) % 2 ? "walkA" : "walkB";
            if (cl.contains("is-typing")) return Math.floor(now / 140) % 2 ? "earL" : "earR";
            if (now < p.blinkUntil) return "blink";
            return ["idle0", "idle1", "idle2", "idle1"][Math.floor(now / 310) % 4];
          }
          if (cl.contains("is-startle")) return Math.floor(now / 115) % 2 ? "wow0" : "wow1";
          if (cl.contains("is-salute")) return "salute";
          if (cl.contains("is-cheer")) return Math.floor(now / 130) % 2 ? "spout1" : "spout2";
          if (cl.contains("is-happy")) return Math.floor(now / 150) % 2 ? "happy" : "happy0";
          if (cl.contains("is-typing") || cl.contains("is-working")) return ["spout0", "spout1", "spout2"][Math.floor(now / 105) % 3];
          if (now < p.blinkUntil) return "blink";
          return ["idle0", "idle1", "idle2", "idle3"][Math.floor(now / 290) % 4];
        }

        var state = {
          running: false, runStart: 0, lastRunningPoll: 0,
          stackUntil: 0, lastSendAt: 0, lastPunctChar: "", lastPunctAt: 0,
          card: null, lastCardScan: 0, lastRect: null, lastFrameAt: 0, initialized: false,
          activeKind: "main", lastSideKey: null
        };

        /* ---------- one-shot classes & bubbles ---------- */
        var pulseTimers = {};
        function pulse(p, cls, ms) {
          p.el.classList.remove(cls);
          /* force a reflow so a repeated pulse restarts its keyframes */
          void p.el.offsetWidth;
          p.el.classList.add(cls);
          var key = p.kind + ":" + cls;
          if (pulseTimers[key]) { cancelLater(pulseTimers[key]); }
          pulseTimers[key] = later(function () { p.el.classList.remove(cls); delete pulseTimers[key]; }, ms);
        }
        function showBubble(p, text, ms) {
          p.bubble.textContent = text;
          p.bubble.classList.add("is-on");
          if (p.bubbleTimer) cancelLater(p.bubbleTimer);
          p.bubbleTimer = later(function () { p.bubble.classList.remove("is-on"); p.bubbleTimer = 0; }, ms || 1500);
        }
        function pickLine(lines) { return lines[Math.floor(Math.random() * lines.length)]; }

        /* ---------- particles ---------- */
        function spawnEffect(cls, x, y, innerHtml, w, h, ttl) {
          var fx = doc.createElement("div");
          fx.className = "comp37-fx " + cls;
          fx.style.width = w + "px";
          fx.style.height = h + "px";
          fx.style.transform = "translate3d(" + Math.round(x) + "px," + Math.round(y) + "px,0)";
          var inner = doc.createElement("div");
          inner.className = "comp37-fx-inner";
          inner.style.width = w + "px";
          inner.style.height = h + "px";
          inner.innerHTML = innerHtml;
          fx.appendChild(inner);
          layer.appendChild(fx);
          later(function () { if (fx.parentNode) fx.parentNode.removeChild(fx); }, ttl || 1100);
        }
        function hearts(p, n) {
          if (reduceMotion) return;
          for (var i = 0; i < n; i++) {
            var hx = p.x + p.w / 2 - 10 + (Math.random() - 0.5) * 30;
            var hy = p.y - 6 - i * 4;
            spawnEffect("heart", hx, hy, HEART_SVG, 21, 18, 1100);
          }
        }
        function sparkle(x, y) {
          if (reduceMotion) return;
          spawnEffect("spark", x - 7, y - 7, SPARK_SVG, 15, 15, 800);
        }

        /* ---------- pet click / drag / stack ---------- */
        function petCenter(p) { return { x: p.x + p.w / 2, y: p.y + p.h / 2 }; }

        function onPetClick(p) {
          var clickNow = performance.now();
          if (p.lastClickAt && clickNow - p.lastClickAt < 420) {
            p.lastClickAt = 0;
            resetPetPosition(p);
            return;
          }
          p.lastClickAt = clickNow;
          pulse(p, "is-happy", 580);
          hearts(p, 2);
          showBubble(p, pickLine(p.kind === "cat" ? CAT_LINES : WHALE_LINES), 1550);
        }

        /* ---------- gravity + stacking (either pet can rest on the other's head) ---------- */
        function petByKind(kind) { return kind === "cat" ? cat : kind === "whale" ? whale : null; }
        /* Where (in this pet's local box) can the other pet's feet rest? */
        function supportOffset(p) { return p.kind === "whale" ? 23 : 5; }
        function horizOverlap(a, b, tight) {
          return Math.abs((a.x + a.w / 2) - (b.x + b.w / 2)) < Math.min(a.w, b.w) * (tight ? 0.72 : 0.66);
        }
        function updateStackClasses() {
          for (var i = 0; i < list.length; i++) {
            var p = list[i];
            p.el.classList.toggle("is-stacked-top", !!p.rest && p.rest !== "rim");
            var under = false;
            for (var j = 0; j < list.length; j++) if (j !== i && list[j].rest === p.kind) under = true;
            p.el.classList.toggle("is-stacked-under", under);
          }
        }

        function onPetPointerDown(p, ev) {
          if (ev.button !== 0) return;
          ev.preventDefault();
          ev.stopPropagation();
          p.down = true; p.moved = false; p.pointerId = ev.pointerId;
          p.offX = ev.clientX - p.x; p.offY = ev.clientY - p.y;
          try { p.el.setPointerCapture(ev.pointerId); } catch (e) {}
        }
        function resetPetPosition(p, ev) {
          if (ev) { ev.preventDefault(); ev.stopPropagation(); }
          if (p.dragging) return;
          p.custom = null;
          p.rest = "rim";
          p.vy = 0; p.vx = 0;
          savePositions();
          updateStackClasses();
          pulse(p, "is-happy", 520);
          hearts(p, 1);
          showBubble(p, p.kind === "cat" ? "回到右上角啦～" : "回到左上角啦～", 1300);
        }
        list.forEach(function (p) {
          p.el.addEventListener("pointerdown", function (ev) { onPetPointerDown(p, ev); }, { passive: false });
          p.el.addEventListener("dblclick", function (ev) { resetPetPosition(p, ev); });
          p.el.addEventListener("contextmenu", function (ev) { ev.preventDefault(); });
        });

        function onPointerMove(ev) {
          var p = null;
          if (cat.down && cat.pointerId === ev.pointerId) p = cat;
          else if (whale.down && whale.pointerId === ev.pointerId) p = whale;
          if (!p) return;
          if (!p.moved) {
            if (Math.hypot(ev.clientX - (p.x + p.offX), ev.clientY - (p.y + p.offY)) < 4) return;
            p.moved = true; p.dragging = true;
            p.el.classList.add("is-dragging");
            p.rest = null; p.vy = 0; p.vx = 0;
            updateStackClasses();
          }
          if (p.moved) {
            var lr = state.lastRect;
            if (lr && lr.width > 0) {
              /* Free to lift, but horizontally still tied to the composer and never below its rim. */
              p.x = Math.max(lr.left + 2, Math.min(lr.right - p.w - 2, ev.clientX - p.offX));
              var topLimit = 4;
              var bottomLimit = Math.max(topLimit, lr.top + 4 - p.h);
              p.y = Math.max(topLimit, Math.min(bottomLimit, ev.clientY - p.offY));
            } else {
              var maxX = Math.max(4, view.innerWidth - p.w - 4);
              var maxY = Math.max(4, view.innerHeight - p.h - 4);
              p.x = Math.max(4, Math.min(maxX, ev.clientX - p.offX));
              p.y = Math.max(4, Math.min(maxY, ev.clientY - p.offY));
            }
            p.el.style.transform = "translate3d(" + Math.round(p.x) + "px," + Math.round(p.y) + "px,0)";
          }
        }
        function onPointerUp(ev) {
          var p = null;
          if (cat.down && cat.pointerId === ev.pointerId) p = cat;
          else if (whale.down && whale.pointerId === ev.pointerId) p = whale;
          if (!p) return;
          p.down = false; p.pointerId = -1;
          try { p.el.releasePointerCapture(ev.pointerId); } catch (e) {}
          if (!p.moved) { p.dragging = false; onPetClick(p); return; }
          p.dragging = false;
          p.el.classList.remove("is-dragging");
          /* Release into gravity: it will fall onto the composer rim or onto the other pet's head. */
          p.rest = null; p.vy = 0; p.vx = 0;
          updateStackClasses();
          if (state.lastRect) {
            p.custom = { rx: Math.round((p.x - state.lastRect.left) * 10) / 10 };
            savePositions();
          }
          p.moved = false;
        }
        view.addEventListener("pointermove", onPointerMove, true);
        view.addEventListener("pointerup", onPointerUp, true);
        view.addEventListener("pointercancel", onPointerUp, true);

        /* ---------- input / send / punctuation ---------- */
        var typingTimer = 0;
        function draftText(input) {
          return ((input && (input.innerText || input.textContent)) || "").replace(/\u200b/g, "").trim();
        }
        function setTypingPulse() {
          list.forEach(function (p) { p.el.classList.add("is-typing"); });
          if (typingTimer) cancelLater(typingTimer);
          typingTimer = later(function () { list.forEach(function (p) { p.el.classList.remove("is-typing"); }); typingTimer = 0; }, 430);
        }
        function reactPunct(kind) {
          if (kind === "question") {
            pulse(cat, "is-tilt", 860);
            showBubble(cat, "？", 720);
          } else {
            pulse(whale, "is-startle", 740);
            showBubble(whale, "！", 720);
          }
        }
        function inspectComposerInput(input, now) {
          if (!input || input.hasAttribute("data-composer-composing") || !input.isConnected) return;
          var text = draftText(input);
          if (!text) { state.lastPunctChar = ""; return; }
          var last = text.slice(-1);
          var kind = last === "？" || last === "?" ? "question" : (last === "！" || last === "!" ? "exclaim" : "");
          if (!kind) { state.lastPunctChar = ""; return; }
          if (last === state.lastPunctChar && now - state.lastPunctAt < 2200) return;
          state.lastPunctChar = last; state.lastPunctAt = now;
          reactPunct(kind);
        }
        /* Pets follow the active conversation: the main composer OR the right-panel side conversation.
         * Both reuse the same InputBar; subagent/review previews are still excluded. */
        var MAIN_ROOT_SELECTOR = '[data-slot="main.conversation"] [data-conversation-content][data-conversation-variant="main"]';
        var SIDE_CHAT_SELECTOR = "[data-sidechat], [data-sidebar-chat]";
        var SIDE_PANEL_SELECTOR = "[data-sidechat], [data-sidebar-chat], [data-sidebar-right-session], [data-sidebar-right-panel]";
        function composerKind(card) {
          if (!card || !card.closest) return "";
          if (card.closest(SIDE_CHAT_SELECTOR)) return "side";
          if (card.closest(MAIN_ROOT_SELECTOR) && !card.closest("[data-sidebar-right-session], [data-sidebar-right-panel], [data-sidechat], [data-sidebar-chat], [data-dockkit-pane], [data-dockkit-float]")) return "main";
          return "";
        }
        function setActiveComposer(kind) {
          if (kind !== "main" && kind !== "side") return;
          if (state.activeKind !== kind) { state.activeKind = kind; state.lastCardScan = 0; }
        }
        function onFocusIn(ev) {
          var target = ev.target;
          if (!target || !target.closest) return;
          var card = target.closest("[data-composer-card]");
          var kind = composerKind(card);
          if (!kind) {
            if (target.closest(SIDE_PANEL_SELECTOR)) kind = "side";
            else if (target.closest(MAIN_ROOT_SELECTOR)) kind = "main";
          }
          setActiveComposer(kind);
        }
        function onInputEvent(ev) {
          var target = ev.target;
          if (!target || !target.closest) return;
          var card = target.closest("[data-composer-card]");
          var kind = composerKind(card);
          if (!kind) return;
          setActiveComposer(kind);
          var input = target.closest("[data-composer-input]") || card.querySelector("[data-composer-input]");
          if (!input || input.hasAttribute("data-composer-composing")) return;
          setTypingPulse();
          inspectComposerInput(input, performance.now());
        }
        function onCompositionEnd(ev) {
          var target = ev.target;
          if (!target || !target.closest) return;
          var kind = composerKind(target.closest("[data-composer-card]"));
          if (!kind) return;
          setActiveComposer(kind);
          later(function () {
            var input = target.closest && target.closest("[data-composer-input]");
            if (!input) return;
            setTypingPulse();
            inspectComposerInput(input, performance.now());
          }, 55);
        }

        function triggerSend() {
          var now = performance.now();
          if (now - state.lastSendAt < 450) return;
          state.lastSendAt = now;
          pulse(cat, "is-salute", 760);
          pulse(whale, "is-salute", 760);
          if (!reduceMotion) {
            sparkle(cat.x + cat.w / 2, cat.y + 2);
            sparkle(whale.x + whale.w * 0.72, whale.y + 4);
          }
        }
        function watchForSend(input, delay) {
          var before = draftText(input);
          if (!before) return;
          later(function () {
            if (dead || !input.isConnected) return;
            if (draftText(input).length === 0) triggerSend();
          }, delay);
        }
        function onKeyDown(ev) {
          if (ev.repeat || ev.isComposing || ev.keyCode === 229) return;
          if (ev.key !== "Enter" || ev.shiftKey) return;
          var target = ev.target;
          if (!target || !target.closest) return;
          var input = target.closest("[data-composer-input]");
          if (!input) return;
          var kind = composerKind(input.closest("[data-composer-card]"));
          if (!kind) return;
          setActiveComposer(kind);
          watchForSend(input, 240);
        }

        /* ---------- send-button detection only: clicking bare wallpaper no longer moves the pets ---------- */
        function isBareBackdrop(target) {
          if (!target || target.nodeType !== 1) return false;
          if (target.closest("#" + LAYER_ID)) return false;
          if (target.closest(BLANK_SKIP)) return false;
          var cursor = "";
          try { cursor = view.getComputedStyle(target).cursor; } catch (e) { return false; }
          return cursor === "auto" || cursor === "default";
        }
        function onGlobalPointerDown(ev) {
          if (ev.button !== 0 || ev.isPrimary === false) return;
          if (typeof ev.clientX === "number" && typeof ev.clientY === "number") {
            pointer.x = ev.clientX; pointer.y = ev.clientY; pointer.inside = true;
          }
          var target = ev.target;
          if (!target || !target.closest) return;
          if (target.closest("#" + LAYER_ID)) return;
          if (target.closest(SIDE_PANEL_SELECTOR)) setActiveComposer("side");
          else if (target.closest(MAIN_ROOT_SELECTOR)) setActiveComposer("main");
          /* sending by the button: if the draft clears shortly after a button press, salute */
          var btn = target.closest("[data-composer-card] button");
          if (btn) {
            var card = btn.closest("[data-composer-card]");
            var kind = composerKind(card);
            if (!kind) return;
            setActiveComposer(kind);
            var input = card && card.querySelector("[data-composer-input]");
            if (input) watchForSend(input, 240);
            return;
          }
        }

        view.addEventListener("input", onInputEvent, true);
        view.addEventListener("compositionend", onCompositionEnd, true);
        view.addEventListener("keydown", onKeyDown, { capture: true, passive: true });
        view.addEventListener("pointerdown", onGlobalPointerDown, true);
        view.addEventListener("focusin", onFocusIn, true);

        /* ---------- running state, completion ---------- */
        function celebrate() {
          pulse(cat, "is-cheer", 800);
          pulse(whale, "is-cheer", 800);
          later(function () { hearts(cat, 3); hearts(whale, 3); }, 260);
          later(function () { sparkle(cat.x + cat.w * 0.5, cat.y + 4); sparkle(whale.x + whale.w * 0.65, whale.y + 6); }, 320);
        }
        function pollRunning(now) {
          var running = !!doc.querySelector("[data-chat-running]:not([data-holding]), [data-streaming]");
          if (running && !state.running) {
            state.running = true; state.runStart = now;
            list.forEach(function (p) { p.el.classList.add("is-working"); });
          } else if (!running && state.running) {
            state.running = false;
            list.forEach(function (p) { p.el.classList.remove("is-working"); });
            if (now - state.runStart > 180) celebrate();
          }
        }

        /* ---------- magnetic fluid rim around the composer ---------- */
        function fluidRoundRect(c, x, y, w, h, r) {
          c.beginPath();
          c.moveTo(x + r, y);
          c.arcTo(x + w, y, x + w, y + h, r);
          c.arcTo(x + w, y + h, x, y + h, r);
          c.arcTo(x, y + h, x, y, r);
          c.arcTo(x, y, x + w, y, r);
          c.closePath();
        }
        function sdRoundRectLocal(px, py, hw, hh, r) {
          var qx = Math.abs(px) - (hw - r), qy = Math.abs(py) - (hh - r);
          return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
        }
        /* Where does the ray from the card centre at `ang` hit the rounded border? */
        function borderRay(ang, hw, hh, r) {
          var dx = Math.cos(ang), dy = Math.sin(ang);
          var lo = 0, hi = Math.hypot(hw, hh) + 2;
          for (var i = 0; i < 13; i++) {
            var mid = (lo + hi) / 2;
            if (sdRoundRectLocal(dx * mid, dy * mid, hw, hh, r) > 0) hi = mid; else lo = mid;
          }
          var t = (lo + hi) / 2;
          return { x: dx * t, y: dy * t };
        }
        function drawFluid(now, r) {
          if (!FLUID_ENABLED || reduceMotion) return;
          var w = view.innerWidth, h = view.innerHeight;
          var dpr = Math.min(view.devicePixelRatio || 1, 2);
          if (fw !== w || fh !== h || fdpr !== dpr) {
            fw = w; fh = h; fdpr = dpr;
            fluidCanvas.width = Math.round(w * dpr);
            fluidCanvas.height = Math.round(h * dpr);
            fluidCanvas.style.width = w + "px";
            fluidCanvas.style.height = h + "px";
            fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          }
          fctx.clearRect(0, 0, w, h);
          if (!r) return;
          var t = now / 1000;
          var night = doc.documentElement.getAttribute("data-dsh-skin-37") === "night"
            || (!doc.documentElement.hasAttribute("data-dsh-skin-37") && doc.body.hasAttribute("data-ds-dark-theme"));
          var palette = night ? [
            { core: "rgba(235,247,255,", main: "rgba(104,214,255," },
            { core: "rgba(240,230,255,", main: "rgba(156,124,255," },
            { core: "rgba(255,244,214,", main: "rgba(255,190,102," }
          ] : [
            { core: "rgba(255,255,255,", main: "rgba(48,142,235," },
            { core: "rgba(240,246,255,", main: "rgba(104,108,232," },
            { core: "rgba(235,252,255,", main: "rgba(48,182,222," }
          ];
          var rad = Math.min(28, r.height * 0.5, r.width * 0.5);
          var hw = r.width / 2, hh = r.height / 2;
          var cx = r.left + hw, cy = r.top + hh;
          var insidePointer = pointer.inside && pointer.x >= r.left && pointer.x <= r.right && pointer.y >= r.top && pointer.y <= r.bottom;
          var maxPull = insidePointer ? 34 : 62;
          var influence = 260;
          fctx.save();
          fctx.lineCap = "round";
          fctx.lineJoin = "round";
          /* breathing base rim */
          fctx.strokeStyle = palette[0].main + (night ? "0.34)" : "0.28)");
          fctx.lineWidth = 2;
          fctx.shadowColor = palette[0].main + "0.6)";
          fctx.shadowBlur = night ? 14 : 8;
          fluidRoundRect(fctx, r.left, r.top, r.width, r.height, rad);
          fctx.stroke();
          fctx.shadowBlur = 0;
          fctx.globalCompositeOperation = night ? "lighter" : "source-over";

          var i, p;
          for (i = 0; i < FLUID_N; i++) {
            p = fluidParts[i];
            var ang = p.base + t * 0.20 + Math.sin(t * 0.62 + p.phase) * 0.055;
            var off = borderRay(ang, hw, hh, rad);
            var len = Math.hypot(off.x, off.y) || 1;
            var nx = off.x / len, ny = off.y / len;
            var rim = Math.sin(t * 1.35 + p.phase) * 1.7 + Math.sin(t * 0.5 + p.phase * 1.9) * 0.9;
            var bx = cx + off.x + nx * rim, by = cy + off.y + ny * rim;
            var tx = 0, ty = 0, strength = 0;
            if (pointer.inside) {
              var dx = pointer.x - bx, dy = pointer.y - by;
              var d = Math.hypot(dx, dy);
              if (d < influence && d > 0.01) {
                strength = Math.pow(1 - d / influence, 1.55);
                tx = dx / d * maxPull * strength;
                ty = dy / d * maxPull * strength;
              }
            }
            p.vx += (tx - p.ox) * 0.16;
            p.vy += (ty - p.oy) * 0.16;
            p.vx *= 0.76; p.vy *= 0.76;
            p.ox += p.vx; p.oy += p.vy;
            p._bx = bx; p._by = by;
            p._px = bx + p.ox; p._py = by + p.oy;
            p._s = strength;
          }
          /* liquid tendrils: stretched towards the cursor */
          for (i = 0; i < FLUID_N; i++) {
            p = fluidParts[i];
            if (p._s <= 0.06) continue;
            var cT = palette[p.tier];
            var mx = (p._bx + p._px) / 2 + (p._py - p._by) * 0.25;
            var my = (p._by + p._py) / 2 - (p._px - p._bx) * 0.25;
            fctx.strokeStyle = cT.main + (p._s * 0.42).toFixed(3) + ")";
            fctx.lineWidth = 1.2 + p._s * 3.2;
            fctx.beginPath();
            fctx.moveTo(p._bx, p._by);
            fctx.quadraticCurveTo(mx, my, p._px, p._py);
            fctx.stroke();
          }
          /* soft glowing ferrofluid beads */
          for (i = 0; i < FLUID_N; i++) {
            p = fluidParts[i];
            var col = palette[p.tier];
            var baseR = 5.4 * p.r + 1.6 * Math.sin(t * 1.7 + p.phase);
            var br = Math.max(2.2, baseR * (1 + p._s * 1.5));
            var g = fctx.createRadialGradient(p._px, p._py, 0, p._px, p._py, br);
            g.addColorStop(0, col.core + (0.55 + p._s * 0.3).toFixed(3) + ")");
            g.addColorStop(0.38, col.main + (0.52 + p._s * 0.25).toFixed(3) + ")");
            g.addColorStop(1, col.main + "0)");
            fctx.fillStyle = g;
            fctx.beginPath();
            fctx.arc(p._px, p._py, br, 0, Math.PI * 2);
            fctx.fill();
          }
          fctx.restore();
        }

        /* ---------- pointer comet: spring-lagged soft trail; fully yields over text / inputs ---------- */
        var cursorAlpha = 0;
        function cursorIsOverTextOrControl(px, py) {
          var el;
          try { el = doc.elementFromPoint(px, py); } catch (e) { return false; }
          if (!el) return false;
          if (el.closest && el.closest("#" + LAYER_ID)) return true; /* our own pets/buttons: yield too */
          if (el.closest && el.closest("[data-composer-card], input, textarea, select, [contenteditable=''], [contenteditable='true'], [contenteditable='plaintext-only'], [role='textbox'], [role='searchbox'], [role='button'], [role='tab'], [role='menuitem'], button, a[href], label, p, span, li, ul, ol, dl, dt, dd, pre, code, kbd, samp, h1, h2, h3, h4, h5, h6, table, thead, tbody, tr, td, th, blockquote, figure, figcaption, summary, details")) return true;
          if (el.childElementCount === 0 && el.textContent && el.textContent.trim().length > 0) return true;
          try {
            var cur = view.getComputedStyle(el).cursor;
            if (cur === "text" || cur === "pointer" || cur === "grab" || cur === "grabbing") return true;
          } catch (e) {}
          return false;
        }
        function drawCursorCompanion(now) {
          if (!cctx) return;
          var w = view.innerWidth, h = view.innerHeight;
          var dpr = Math.min(view.devicePixelRatio || 1, 2);
          if (cw !== w || chh !== h || cdpr !== dpr) {
            cw = w; chh = h; cdpr = dpr;
            cursorCanvas.width = Math.round(w * dpr);
            cursorCanvas.height = Math.round(h * dpr);
            cursorCanvas.style.width = w + "px";
            cursorCanvas.style.height = h + "px";
            cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          }
          cctx.clearRect(0, 0, w, h);
          if (!pointer.inside || reduceMotion) {
            cursorPos.init = false; cursorAlpha = 0; cursorTrail.length = 0; cursorLastAt = 0; return;
          }
          var nowDt = Math.min(0.05, Math.max(0.004, (now - (cursorLastAt || now - 16)) / 1000));
          cursorLastAt = now;
          var rawX = pointer.x, rawY = pointer.y;
          var tx = Math.max(4, Math.min(w - 4, rawX));
          var ty = Math.max(4, Math.min(h - 4, rawY));
          var overText = cursorIsOverTextOrControl(rawX, rawY);
          var K = 220, zeta = 0.95, C = 2 * zeta * Math.sqrt(K);
          if (!cursorPos.init) {
            cursorPos.x = tx; cursorPos.y = ty; cursorPos.vx = 0; cursorPos.vy = 0; cursorPos.init = true;
            cursorAlpha = overText ? 0 : 1;
          } else {
            var jump = Math.hypot(tx - cursorPos.x, ty - cursorPos.y);
            if (jump > 460) { /* teleport / big skip: snap, don't draw a huge streak */
              cursorPos.x = tx; cursorPos.y = ty; cursorPos.vx = 0; cursorPos.vy = 0; cursorTrail.length = 0;
            } else {
              cursorPos.vx += ((tx - cursorPos.x) * K - cursorPos.vx * C) * nowDt;
              cursorPos.vy += ((ty - cursorPos.y) * K - cursorPos.vy * C) * nowDt;
              var sp = Math.hypot(cursorPos.vx, cursorPos.vy);
              if (sp > 2500) { cursorPos.vx = cursorPos.vx / sp * 2500; cursorPos.vy = cursorPos.vy / sp * 2500; }
              cursorPos.x += cursorPos.vx * nowDt;
              cursorPos.y += cursorPos.vy * nowDt;
            }
          }
          var targetAlpha = overText ? 0 : 1;
          cursorAlpha += (targetAlpha - cursorAlpha) * (1 - Math.exp(-nowDt / 0.085));
          if (cursorAlpha < 0.015) { cursorAlpha = 0; cursorTrail.length = 0; return; }
          /* Record the lagging head's path: trailing wisp exists only while it is moving. */
          if (!overText) {
            var last = cursorTrail[cursorTrail.length - 1];
            if (!last || Math.hypot(cursorPos.x - last.x, cursorPos.y - last.y) >= 6) {
              cursorTrail.push({ x: cursorPos.x, y: cursorPos.y, t: now, tier: cursorTrail.length % 3 });
              if (cursorTrail.length > 20) cursorTrail.shift();
            }
          }
          while (cursorTrail.length && now - cursorTrail[0].t > 230) cursorTrail.shift();
          var x = cursorPos.x, y = cursorPos.y;
          var night = doc.documentElement.getAttribute("data-dsh-skin-37") === "night"
            || (!doc.documentElement.hasAttribute("data-dsh-skin-37") && doc.body.hasAttribute("data-ds-dark-theme"));
          var trailCols = night ? [[255,216,130],[110,232,255],[190,150,255]] : [[214,152,32],[34,138,226],[108,92,226]];
          cctx.save();
          cctx.globalCompositeOperation = night ? "lighter" : "source-over";
          /* 1) soft tapering tail (head is widest/brightest, old points fade to a thin wisp) */
          for (var i = 0; i < cursorTrail.length; i++) {
            var p = cursorTrail[i];
            var age = (now - p.t) / 230;
            if (age < 0 || age >= 1) continue;
            var f = (1 - age) * (1 - age);
            var px = p.x, py = p.y;
            var col = trailCols[p.tier];
            var tr = 1.0 + f * 4.6;
            var g = cctx.createRadialGradient(px, py, 0, px, py, tr + 2.2);
            g.addColorStop(0, "rgba(" + col[0] + "," + col[1] + "," + col[2] + "," + (0.46 * f * cursorAlpha).toFixed(3) + ")");
            g.addColorStop(1, "rgba(" + col[0] + "," + col[1] + "," + col[2] + ",0)");
            cctx.fillStyle = g;
            cctx.beginPath(); cctx.arc(px, py, tr + 2.2, 0, Math.PI * 2); cctx.fill();
            /* sparse tiny star spark on every other sample */
            if (p.tier === 1) {
              var s = 1.1 + f * 1.5;
              cctx.fillStyle = "rgba(" + (night ? "255,244,205" : "255,255,255") + "," + (0.62 * f * cursorAlpha).toFixed(3) + ")";
              cctx.beginPath();
              cctx.moveTo(px, py - s * 1.8); cctx.lineTo(px + s * 0.55, py - s * 0.55); cctx.lineTo(px + s * 1.8, py);
              cctx.lineTo(px + s * 0.55, py + s * 0.55); cctx.lineTo(px, py + s * 1.8); cctx.lineTo(px - s * 0.55, py + s * 0.55);
              cctx.lineTo(px - s * 1.8, py); cctx.lineTo(px - s * 0.55, py - s * 0.55); cctx.closePath(); cctx.fill();
            }
          }
          /* 2) glowing head: a gentle blurred comet core (not a hard ring; invisible whenever over text/inputs) */
          var alpha = cursorAlpha;
          var haloR = 17;
          var hg = cctx.createRadialGradient(x, y, 0, x, y, haloR);
          if (night) {
            hg.addColorStop(0, "rgba(255,246,225," + (0.62 * alpha).toFixed(3) + ")");
            hg.addColorStop(0.28, "rgba(160,214,255," + (0.36 * alpha).toFixed(3) + ")");
            hg.addColorStop(0.62, "rgba(132,126,255," + (0.16 * alpha).toFixed(3) + ")");
            hg.addColorStop(1, "rgba(120,120,255,0)");
          } else {
            hg.addColorStop(0, "rgba(255,255,255," + (0.78 * alpha).toFixed(3) + ")");
            hg.addColorStop(0.28, "rgba(74,150,244," + (0.42 * alpha).toFixed(3) + ")");
            hg.addColorStop(0.62, "rgba(104,92,228," + (0.15 * alpha).toFixed(3) + ")");
            hg.addColorStop(1, "rgba(104,92,228,0)");
          }
          cctx.fillStyle = hg;
          cctx.beginPath(); cctx.arc(x, y, haloR, 0, Math.PI * 2); cctx.fill();
          /* two tiny orbiting motes around the lagging head (small, soft, no line ring) */
          for (var k = 0; k < 3; k++) {
            var ang = now / 1000 * (1.55 + k * 0.12) + k * Math.PI * 2 / 3;
            var mx = x + Math.cos(ang) * 9.5, my = y + Math.sin(ang) * 4.2;
            var mc = trailCols[k];
            var mg = cctx.createRadialGradient(mx, my, 0, mx, my, 4.4);
            mg.addColorStop(0, "rgba(" + mc[0] + "," + mc[1] + "," + mc[2] + "," + (0.8 * alpha).toFixed(3) + ")");
            mg.addColorStop(1, "rgba(" + mc[0] + "," + mc[1] + "," + mc[2] + ",0)");
            cctx.fillStyle = mg;
            cctx.beginPath(); cctx.arc(mx, my, 4.4, 0, Math.PI * 2); cctx.fill();
          }
          cctx.restore();
        }

        /* ---------- layout + animation loop ---------- */
        var composerCardIds = typeof WeakMap === "function" ? new WeakMap() : null;
        var composerCardSeq = 0;
        function composerCardId(card) {
          if (!composerCardIds) return "";
          if (!composerCardIds.has(card)) composerCardIds.set(card, ++composerCardSeq);
          return String(composerCardIds.get(card));
        }
        function isUsableComposerCard(card) {
          if (!card || !card.isConnected || !card.closest) return false;
          if (card.closest("[inert]")) return false;
          var r = card.getBoundingClientRect();
          if (r.width < 220 || r.height < 40) return false;
          if (r.bottom < 0 || r.top > view.innerHeight || r.right < 0 || r.left > view.innerWidth) return false;
          var cs = view.getComputedStyle(card);
          return cs.visibility !== "hidden" && cs.display !== "none";
        }
        function findMainComposerCard() {
          var roots = doc.querySelectorAll(MAIN_ROOT_SELECTOR);
          var best = null, bestArea = 0;
          for (var i = 0; i < roots.length; i++) {
            var root = roots[i];
            /* Structural belt-and-braces: the main root must not live inside the right panel or an inert layer. */
            if (root.closest("[data-sidebar-right-session], [data-sidebar-right-panel], [data-sidechat], [data-sidebar-chat], [data-dockkit-pane], [data-dockkit-float], [inert]")) continue;
            var rcs = view.getComputedStyle(root);
            if (rcs.visibility === "hidden" || rcs.display === "none") continue;
            var nodes = root.querySelectorAll("[data-composer-card]");
            for (var j = 0; j < nodes.length; j++) {
              var card = nodes[j];
              if (!isUsableComposerCard(card)) continue;
              var r = card.getBoundingClientRect();
              var area = r.width * r.height;
              if (area > bestArea) { bestArea = area; best = card; }
            }
          }
          return best;
        }
        function findSideComposerCard() {
          var roots = doc.querySelectorAll(SIDE_CHAT_SELECTOR);
          var best = null, bestArea = 0;
          for (var i = 0; i < roots.length; i++) {
            var root = roots[i];
            if (root.closest("[inert]")) continue;
            var rcs = view.getComputedStyle(root);
            if (rcs.visibility === "hidden" || rcs.display === "none") continue;
            var nodes = root.querySelectorAll("[data-composer-card]");
            for (var j = 0; j < nodes.length; j++) {
              var card = nodes[j];
              if (!isUsableComposerCard(card)) continue;
              var r = card.getBoundingClientRect();
              var area = r.width * r.height;
              if (area > bestArea) { bestArea = area; best = card; }
            }
          }
          return best;
        }
        function findComposerCard() {
          /* A fullscreen right panel covers the main column while the main card still has a rect: keep only side candidates then. */
          var rightFullscreen = !!doc.querySelector("[data-rightbar-fullscreen]") ||
            !!doc.querySelector('[data-sidebar-right-session] [data-sidebar-right-panel="fullscreen"][data-sidebar-right-open]');
          var mainCard = rightFullscreen ? null : findMainComposerCard();
          var sideCard = findSideComposerCard();
          var sideKey = null;
          if (sideCard) {
            var sid = sideCard.getAttribute("data-composer-session");
            sideKey = sid ? ("session:" + sid) : ("node:" + composerCardId(sideCard));
          }
          /* Focused composer wins; otherwise a newly opened / newly switched side conversation pulls the pets over. */
          var focusKind = "";
          var active = doc.activeElement;
          if (active && active.closest) {
            var focusedCard = active.closest("[data-composer-card]");
            var fk = composerKind(focusedCard);
            if (fk === "main" && focusedCard === mainCard) focusKind = "main";
            else if (fk === "side" && focusedCard === sideCard) focusKind = "side";
          }
          if (focusKind) state.activeKind = focusKind;
          else if (sideKey !== state.lastSideKey) state.activeKind = sideKey ? "side" : "main";
          state.lastSideKey = sideKey;
          if (state.activeKind === "side") return sideCard || mainCard;
          if (state.activeKind === "main") return mainCard || sideCard;
          return mainCard || sideCard || null;
        }

        var raf = 0;
        var dead = false;
        var started = false;
        function setPetsVisible(v) {
          for (var pi = 0; pi < list.length; pi++) list[pi].el.style.visibility = v ? "visible" : "hidden";
        }
        function frame(now) {
          if (dead) return;
          raf = view.requestAnimationFrame(frame);
          if (doc.hidden) return;

          if (now - state.lastRunningPoll > 320) {
            state.lastRunningPoll = now;
            pollRunning(now);
          }
          /* The tiny pointer charm lives in the same overlay and works on every page. */
          drawCursorCompanion(now);

          if (!state.card || !state.card.isConnected || now - state.lastCardScan > 350) {
            state.lastCardScan = now;
            state.card = findComposerCard();
          }
          if (!state.card || !state.card.isConnected) {
            setPetsVisible(false);
            return;
          }
          var r = state.card.getBoundingClientRect();
          if (r.width < 220 || r.height < 40) { setPetsVisible(false); return; }
          setPetsVisible(true);
          state.lastRect = r;

          /* Horizontal homes along the composer's top rim. Vertical motion is handled by gravity below. */
          var whaleHomeX = r.left + 7;
          if (whale.custom) whaleHomeX = r.left + whale.custom.rx;
          var catHomeX = r.right - cat.w - 13;
          if (cat.custom) catHomeX = r.left + cat.custom.rx;
          whaleHomeX = Math.max(r.left + 2, Math.min(r.right - whale.w - 2, whaleHomeX));
          catHomeX = Math.max(r.left + 2, Math.min(r.right - cat.w - 2, catHomeX));
          var rimBottomY = r.top + 4;
          var minX = r.left + 2;

          if (!state.initialized) {
            whale.x = whaleHomeX; whale.y = rimBottomY - whale.h; whale.rest = "rim"; whale.vy = 0; whale.ready = true;
            cat.x = catHomeX; cat.y = rimBottomY - cat.h; cat.rest = "rim"; cat.vy = 0; cat.ready = true;
            list.forEach(function (p) {
              if (!p.pendingRest) return;
              var b = petByKind(p.pendingRest);
              if (b && b.rest === "rim") {
                p.rest = p.pendingRest;
                p.restDx = p.pendingRestDx || 0;
                p.x = b.x + p.restDx;
                p.y = b.y + supportOffset(b) - p.h;
              }
              p.pendingRest = null;
            });
            state.initialized = true;
          }

          var dt = Math.max(0.001, Math.min(0.05, (now - (state.lastFrameAt || now - 16)) / 1000));
          state.lastFrameAt = now;
          var GRAVITY = 2300;

          function stepPet(p) {
            var other = p.kind === "whale" ? cat : whale;
            var myHomeX = p.kind === "whale" ? whaleHomeX : catHomeX;
            if (p.dragging) { p.rest = null; return; }
            if (p.rest === "rim") {
              p.x += (myHomeX - p.x) * 0.25;
              p.y = rimBottomY - p.h;
              p.vy = 0;
              return;
            }
            if (p.rest === "cat" || p.rest === "whale") {
              var bottom = petByKind(p.rest);
              var valid = bottom && bottom.ready && !bottom.dragging && bottom.rest !== p.kind && horizOverlap(p, bottom, true);
              if (valid) {
                p.x = bottom.x + p.restDx;
                p.y = bottom.y + supportOffset(bottom) - p.h;
                p.vy = 0;
                return;
              }
              p.rest = null; p.vy = 0; /* lost its perch, now it falls */
            }
            /* Airborne: only gravity pulls it down; it lands on the other pet's head first if aligned. */
            p.vy = Math.min(1800, p.vy + GRAVITY * dt);
            var prevBottom = p.y + p.h;
            p.y += p.vy * dt;
            var newBottom = p.y + p.h;
            var maxX = Math.max(minX, r.right - p.w - 2);
            p.x = Math.max(minX, Math.min(maxX, p.x));
            var land = null;
            if (other && other.ready && !other.dragging && other.rest !== p.kind && horizOverlap(p, other, false)) {
              var sOther = other.y + supportOffset(other);
              if (prevBottom <= sOther + 3 && newBottom >= sOther) land = { type: other.kind, surface: sOther, other: other };
            }
            if (prevBottom <= rimBottomY + 3 && newBottom >= rimBottomY) {
              if (!land || rimBottomY < land.surface) land = { type: "rim", surface: rimBottomY };
            }
            if (!land) return;
            var impact = p.vy;
            if (land.type === "rim") {
              p.y = rimBottomY - p.h;
              p.rest = "rim"; p.vy = 0;
              if (impact > 140) {
                pulse(p, "is-happy", 360);
                if (impact > 330) hearts(p, 1);
                sparkle(p.x + p.w / 2, p.y + p.h - 2);
              }
            } else {
              p.y = land.surface - p.h;
              p.rest = land.type;
              p.restDx = p.x - land.other.x;
              p.vy = 0;
              hearts(p, 2);
              sparkle(p.x + p.w / 2, p.y + p.h - 2);
              showBubble(p, p.kind === "cat" ? "登高望远喵！" : "上面风景更好～", 1350);
            }
            p.custom = { rx: Math.round((p.x - r.left) * 10) / 10 };
            savePositions();
          }

          stepPet(whale);
          stepPet(cat);
          updateStackClasses();
          list.forEach(function (p) {
            p.el.style.transform = "translate3d(" + Math.round(p.x) + "px," + Math.round(p.y) + "px,0)";
          });

          /* Original frame animation: tail cycles, blinking, spout frames, pose-specific reactions. */
          for (var pi = 0; pi < list.length; pi++) {
            var fp = list[pi];
            if (reduceMotion) { setPetFrame(fp, "idle0"); continue; }
            if (now > fp.nextBlink && now > fp.blinkUntil + 160) {
              fp.blinkUntil = now + 150;
              fp.nextBlink = now + 3000 + Math.random() * 3200;
            }
            setPetFrame(fp, frameFor(fp, now));
          }

          if (!started && whale.ready && cat.ready) {
            started = true;
            later(function () { pulse(whale, "is-happy", 520); pulse(cat, "is-happy", 520); }, 420);
          }
        }

        pollRunning(performance.now());
        raf = view.requestAnimationFrame(frame);

        return function cleanup() {
          dead = true;
          if (raf) view.cancelAnimationFrame(raf);
          var keys = Object.keys(timers);
          for (var i = 0; i < keys.length; i++) view.clearTimeout(timers[keys[i]]);
          timers = {};
          view.removeEventListener("pointermove", onPointerMove, true);
          view.removeEventListener("pointerup", onPointerUp, true);
          view.removeEventListener("pointercancel", onPointerUp, true);
          view.removeEventListener("input", onInputEvent, true);
          view.removeEventListener("compositionend", onCompositionEnd, true);
          view.removeEventListener("keydown", onKeyDown, true);
          view.removeEventListener("pointerdown", onGlobalPointerDown, true);
          view.removeEventListener("focusin", onFocusIn, true);
          view.removeEventListener("pointermove", onFluidPointerMove, true);
          doc.documentElement.removeEventListener("pointerleave", onFluidPointerLeave, true);
          if (layer.parentNode) layer.parentNode.removeChild(layer);
          if (style.parentNode) style.parentNode.removeChild(style);
        };
      }, "companion-37: pixel whale + purple cat");
    }

    return { apply: install };
  }
});
