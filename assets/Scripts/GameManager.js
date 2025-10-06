import CONFIG from "Config";
import language from "./Language";
const GameManager = cc.Class({
    extends: cc.Component,

    properties: {
        audioManager: cc.Node,
        modelEndGame: cc.Node,
        canvas: cc.Node,
        title: cc.Label,
        // instruct: cc.Label,
        intro:cc.Node,
        map: cc.Node,
        bar: cc.Node,
        healthBar: cc.Node,
        tutBox: cc.Node,
        touchController: cc.Node,
        isSelecting: false,
        character1: cc.Node,
        character2: cc.Node,
        map1: cc.Node,
        map2: cc.Node,
        timeEachBurp: 7.5,
        timeEachSbore: 0, 
        changeLevelScreen: cc.Node,
        isShortVerse: true,
        winPopUp: cc.Node,
    },

    statics: {
        instance: null,
    },

    // LIFE-CYCLE CALLBACKS:

    onLoad(){
        this.level = 1;
        if(!GameManager.instance)
            GameManager.instance = this;      
        CONFIG.onGameReady();
        this.audioEngineScript = this.audioManager.getComponent("AudioEngine");
        this.audioEngineScript.playBackground();
        var self = this;
        cc.game.on(cc.game.EVENT_HIDE, function () {
            self.audioEngineScript.muteAudio();
        });
        
        cc.game.on(cc.game.EVENT_SHOW, function () {
            if (CONFIG.isPlaySound)
                self.audioEngineScript.unmuteAudio();
        });
        cc.director.getCollisionManager().enabled = true;

        language.language = CONFIG.language;
    },
    start() {
        // if(CONFIG.language == CONFIG.EN)
        //    this.audioEngineScript.playSfx(1);
        this.fullTile = language.getTitleText(this.level);
        // this.instruct.string = language.getInstrucText();
        //this.title.string = "";
        this.title.string = this.fullTile;
        this.health = 2;
        this.doneTutor = false;
        let originPos = this.tutBox.position;
        cc.tween(this.tutBox).repeatForever(
            cc.tween(this.tutBox).to(1, {position: originPos.add(cc.v2(-55, 425))})
                .to(0.3, {opacity: 0})
                .to(0, {position: originPos})
                .to(0.2, {opacity: 255})
        ).start();
        this.touchController.active = true;

        this.character1.active = true;
        this.map1.active = true;
        this.character2.active = false;
        this.map2.active = false;
        //this.setTile();

        this.scheduleOnce(() => {
            if (this.level == 1) this.playBurpSound();
            if (this.level == 1) this.schedule(this.playBurpSound, this.timeEachBurp);  // bắt đầu lặp sau khi phát lần đầu
        }, 2);
    },

    startLevel2() {
        
        this.level = 2;
        this.fullTile = language.getTitleText(this.level);
        this.title.string = this.fullTile;
        this.health = 2;
        this.doneTutor = true;

        this.character1.active = false;
        this.map1.active = false;
        this.character2.active = true;
        this.map2.active = true;
        // let originPos = this.tutBox.position;
        // cc.tween(this.tutBox).repeatForever(
        //     cc.tween(this.tutBox).to(1, {position: originPos.add(cc.v2(-55, 425))})
        //         .to(0.3, {opacity: 0})
        //         .to(0, {position: originPos})
        //         .to(0.2, {opacity: 255})
        // ).start();
        // this.touchController.active = true;
        this.stopBurpSound();
        this.scheduleOnce(() => {
            if (this.level == 2) this.playSnoreSound();
            if (this.level == 2) this.schedule(this.playSnoreSound, this.timeEachSbore);  // bắt đầu lặp sau khi phát lần đầu
        }, 2);
    },

    playBurpSound() {
        AudioEngine.instance.playSfx(2, 0.4);
    },
    
    stopBurpSound() {
        AudioEngine.instance.stopSfx(2);
        this.unschedule(this.playBurpSound);
    },

    playSnoreSound() {
        AudioEngine.instance.playSfx(4, 0.6);
    },
    stopSnoreSound() {
        AudioEngine.instance.stopSfx(4);
        this.unschedule(this.playSnoreSound);
    },

    async changeLevel() {
        if (this.level == 1) {
            this.changeLevelScreen.active = true;
            this.changeLevelScreen.opacity = 0;
            await this.delay(0.5);
            cc.tween(this.changeLevelScreen)
                .to(0.5, { opacity: 255 }) // fade in (che hết)
                .call(() => {
                    // load scene hoặc đổi level
                    //cc.director.loadScene("Level2");
                    this.changeLevelScreen.active = false;
                    this.startLevel2();
                })
                .to(0.5, { opacity: 0 }) // fade out (hiện lại scene mới)
                .start();

            if (this.isShortVerse) this.endGame();
        }
        else {
            this.level++;
            this.stopSnoreSound();
            await this.delay(0.8);
            this.winPopUp.active = true;
            this.onGoToStore();
            //AudioEngine.instance.muteAudio();
        }
        //await this.delay(1);
        //this.startLevel2();
    },
    async nextTutorial(ava, slots){
        cc.Tween.stopAllByTarget(this.tutBox);
        this.tutBox.active = false;
        //await this.delay(1.5);

        this.tutBox.active = true;
        this.tutBox.position = ava.parent.position;
        // cc.log(this.tutBox.position);
        this.tutBox.children[0].active = true;
        this.tutBox.children[0].getComponent(cc.Sprite).spriteFrame = ava.getComponent(cc.Sprite).spriteFrame;
        let targetPos;
        for(let child of slots){
            if(child.getComponent("SlotEmpty").dataMatch == ava.parent.getComponent("FrameItem").charData)
            {
                let worldPos = child.convertToWorldSpaceAR(cc.v2(0, -10));
                targetPos = this.tutBox.parent.convertToNodeSpaceAR(worldPos);
                break;
            }
        }
        if(targetPos != undefined){
            let duration = targetPos.sub(ava.parent.position).mag() / 600;
            cc.tween(this.tutBox).repeatForever(
                cc.tween(this.tutBox).to(duration, {position: targetPos})
                    .to(0, {position: ava.parent.position})
            ).start();
        }
        else {
            this.doneTutor = true;
            this.tutBox.active = false;
        }
    },
    compeleteTutor(){
        cc.Tween.stopAllByTarget(this.tutBox);
        this.tutBox.active = false;
        this.doneTutor = true;
    },
    async setTile(){
        let i = 0;
        while(i < this.fullTile.length){
            this.title.string += this.fullTile[i];
            i++;
            await this.delay(0.07);
        }
        this.scheduleOnce(this.showMap, 0.5);
    },
    delay(time){
        return new Promise(resolve => setTimeout(resolve, time*1000));
    },
    showMap(){
        cc.tween(this.intro).to(0.5, {opacity: 0}).start();
        cc.tween(this.title.node).to(0.7, {y: 830}).call(() =>
        {
            this.touchController.active = true;
            this.map.active = true;
            this.bar.active = true;
            this.healthBar.active = true;
            this.map.opacity = 0;
            this.bar.opacity = 0;
            this.healthBar.opacity = 0;
            cc.tween(this.map).delay(0.2).to(0.5, {opacity: 255}).start();
            cc.tween(this.bar).delay(0.2).to(0.5, {opacity: 255}).start();
            cc.tween(this.healthBar).delay(0.2).to(0.5, {opacity: 255}).start();
        }).start();
    },

    WrongPos(){
        this.health--;
        this.healthBar.children[this.health].color = new cc.Color(100, 100, 100, 255);
        if(this.health == 0) this.scheduleOnce(this.onGoToStore, 1);
    },
    resetTimer() {
        if (this._tutorialCallback) {
            this.unschedule(this._tutorialCallback);
        }
        this._tutorialCallback = function() {
            if(!this.modelEndGame.active)
                this.onGoToStore();
        }.bind(this);
        this.scheduleOnce(this._tutorialCallback, 15);
    },

    endGame() {
        this.modelEndGame.active = true;
        CONFIG.onEndGame();
    },

    onGoToStore(){
        this.modelEndGame.active = true;
        CONFIG.onEndGame();
        CONFIG.openLinkApp();
    },
    // update (dt) {},
});
window.GameManager = GameManager;