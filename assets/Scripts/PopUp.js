
cc.Class({
    extends: cc.Component,

    properties: {
        button: cc.Node,
    },

    // onLoad () {},

    start () {
        // Giả sử this.playBtn là node của nút Play
        cc.tween(this.button)
            .repeatForever( // lặp vô hạn
                cc.tween()
                    .to(0.6, { scale: 1.5 }, { easing: "sineInOut" }) // phóng to
                    .to(0.6, { scale: 1.3 }, { easing: "sineInOut" }) // thu nhỏ lại
            )
            .start();
    },

    // update (dt) {},
});
