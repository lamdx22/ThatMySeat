import CONFIG from "./Config";
import language from "./Language";

cc.Class({
    extends: cc.Component,

    properties: {
        charData: 0,
        chaterBox: cc.Node,
    },
    start () {
        this.touched = 0;
        this.showChatBox();
        this.ava = this.node.children[0];
        this.originPos = this.ava.position;
        cc.tween(this.ava).repeatForever(
            cc.tween(this.tutBox).to(0.5, {position: this.originPos.add(cc.v2(0, 15))}, {easing: "sineIn"})
                .to(0.5, {position: this.originPos}, {easing: "sineOut"})
        ).start();
    },

    select() {
        cc.Tween.stopAllByTarget(this.ava);
    },

    deSelect() {
        cc.tween(this.ava).repeatForever(
            cc.tween(this.tutBox).to(0.5, {position: this.originPos.add(cc.v2(0, 15))}, {easing: "sineIn"})
                .to(0.5, {position: this.originPos}, {easing: "sineOut"})
        ).start();
    },

    showChatBox(){
        //this.touched ++;
        let label = this.chaterBox.children[0].getComponent(cc.Label);
        if(CONFIG.language == CONFIG.EN) 
           AudioEngine.instance.playSfx(this.charData+1);
        label.string = this.setText();
        
        //this.chaterBox.x = this.node.x - 100;
        //cc.Tween.stopAllByTarget(this.chaterBox);
        this.scheduleOnce(() => {
            this.chaterBox.width = label.node.width + 80;
            //this.chaterBox.height = label.node.height + 80;
        }, 0);
        //this.chaterBox.width = label.node.width + 150;
        // cc.tween(this.chaterBox)
        //     .delay(0.001).call(() => {
        //         this.chaterBox.width = label.node.width + 80;
        //         this.chaterBox.scale = 0.1;
        //     })
        //     .to(0.2, {scale: 0.55})
        //     .delay(1)
        //     .to(0.2, {scale: 0})
        //     .start();
    },
    hideChatBox(){
        this.touched = 0;
        //cc.Tween.stopAllByTarget(this.chaterBox);
        //this.chaterBox.scale = 0;
    },
    setText(){
        let text = "";
        switch(this.charData){
            case 0:
                text = language.getNotNextText();
                break;
            case 1:
                text = language.getTyenaText();
                break;
            case 2:
                text = language.getBedroomText();
                break;
            case 3:
                text = language.getAirelText();
                break;
            case 4:
                text = language.getCindelaText();
                break;
            default:
                text = language.getFinnaText();
                break;
        }
        return text;
    }
    // update (dt) {},
});
