cc.Class({
    extends: cc.Component,

    properties: {
        container: cc.Node,
        slots: [cc.Node],
        starPar: cc.Prefab,
        faceCry: cc.Prefab,
    },

    onLoad() {
        this.node.on(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.node.on(cc.Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
        this.node.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
    },
    start(){
        this.isDragging = false; 
        this.startGame = false;
        this.startDrag = false;
        this.firstTouch = 0;

        this.startPos = cc.v2(0, 0);
        this.avaStartPos = cc.v2(0, 0);
        this.ava = null;
    },

    onTouchStart(event) {
        if(GameManager.instance.isSelecting) return;
        GameManager.instance.isSelecting = true;

        let touchPos = event.getLocation();
        this.isDragging = false;
        this.firstTouch++;

        for (let child of this.container.children) {
            let box = child.children[0].getBoundingBoxToWorld();
            if (box.contains(touchPos)) {

                this.ava = child.children[0];
                let charScript = this.ava.parent.getComponent("FrameItem");
                charScript.select();
                this._chatCallback = () => this.showChatBox(charScript);
                if(charScript.touched < 0) { // == 0
                    charScript.showChatBox();
                    if(!GameManager.instance.doneTutor && this.firstTouch == 1) {
                        GameManager.instance.nextTutorial(this.ava, this.slots);
                    } 
                    else GameManager.instance.compeleteTutor();
                }
                else{
                    // Tutor
                    // if(!GameManager.instance.doneTutor && this.firstTouch == 1) {
                    //     GameManager.instance.nextTutorial(this.ava, this.slots);
                    // } 
                    // else GameManager.instance.compeleteTutor();

                    this.isDragging = true;
                    this.scheduleOnce(this._chatCallback, 0.3);
                    this.startPos = this.node.convertToNodeSpaceAR(touchPos); 
                    this.avaStartPos = this.ava.position;
                    this.ava.setPosition(this.avaStartPos.add(cc.v2(0, 50)));
                }
                break; 
            }
        }
        //if(this.container.children.length == 1) GameManager.instance.onGoToStore();
    },
    showChatBox(charScript){
        // if(!this.isDragging)
        //     charScript.showChatBox();
    },
    onTouchMove(event) {

        if (!this.isDragging || !this.ava) return;
        // GameManager.instance.resetTimer();
        let currentPos = this.node.convertToNodeSpaceAR(event.getLocation()); 
        let delta = currentPos.sub(this.startPos); 

        if(!this.startDrag) {
            AudioEngine.instance.playSfx(10);
            this.startDrag = true;
            let charScript = this.ava.parent.getComponent("FrameItem");
            charScript.hideChatBox();
            this.unschedule(this._chatCallback);
        }
        this.ava.setPosition(this.avaStartPos.add(delta.add(cc.v2(0, 50))));
    },

    onTouchEnd(event) {
        GameManager.instance.isSelecting = false;
        //if(this.firstTouch >= 8) GameManager.instance.onGoToStore();

        if (!this.isDragging) return;
        if(GameManager.instance.tutBox.active) 
        {
            GameManager.instance.compeleteTutor();
        }
        this.isDragging = false;
        this.startDrag = false;

        let charScript = this.ava.parent.getComponent("FrameItem");
        let sl = this.slots;
        for (let child of this.slots) {
            let slotScript = child.getComponent("SlotEmpty");
            if (slotScript.ava && slotScript.ava.active) {
                if(slotScript.dataMatch == charScript.charData){
                    AudioEngine.instance.playSfx(8);
                    let char = this.ava.parent;
                    char.parent = child;
                    char.position = cc.v2(0, 0);
                    char.getComponent(cc.Sprite).enabled = false;
                    child.getComponent(cc.Sprite).enabled = false;
                    child.getComponent(cc.Collider).enabled = false;
                    this.ava.position = cc.v2(0, 0);
                    
                    BarControl.instance.adjustCharacterBar();
                    let star = cc.instantiate(this.starPar);
                    star.parent = child;
                    this.scheduleOnce(() => star.destroy(), 0.8);
                    GameManager.instance.changeLevel();
                    break;
                } else {
                    AudioEngine.instance.playSfx(11);
                    GameManager.instance.WrongPos();
                    let face = cc.instantiate(this.faceCry);
                    face.parent = child;
                    face.position = cc.v2(0, 100);
                    face.opacity = 0;
                    cc.tween(face).to(0.2, {opacity: 255}).delay(1)
                        .to(0.5, {opacity: 0}).call(() =>
                        {
                            face.destroy();
                        }).start();
                }
            }
        }
        if(!this.ava.position.equals(cc.v2(0, 0))){
            let ava = this.ava;            
            cc.tween(ava).to(0.2, {position: this.avaStartPos}).call(() => {charScript.deSelect();}).start();
        }
        this.ava = null;
        this.startPos = this.avaStartPos = cc.v2(0, 0);
    },
});
