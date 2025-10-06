const BarControl = cc.Class({
    extends: cc.Component,

    properties: {
    },
    statics: {
        instance: null,
    },
    onLoad() {
        if (!BarControl.instance) BarControl.instance = this;
    },

    start () {
    },

    adjustCharacterBar() {
        this.child = this.node.children;
        let size = (this.child.length-1) * 172 / 2;
        for (let i = 0; i < this.child.length; i++) {
            let child = this.child[i];
            cc.tween(child).to(0.5, {x: i*172 - size}).start();
        }
    }
});
window.BarControl = BarControl;