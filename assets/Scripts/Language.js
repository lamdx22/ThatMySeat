class Language {
    //languages = ['en','es','vn','jp','kr', 'ru']
    constructor() {
        this.EN = 0;
        this.RU = 1;
        this.JP = 2;
        this.KR = 3;
        this.VN = 4;
        this.ES = 5;

        this.language = this.EN;
        this.title = [
            'GIRL\'S DRINK SEAT BATTLE',                // English
            'БИТВА ЗА МЕСТО С НАПИТКОМ ДЛЯ ДЕВУШЕК',    // Russian
            '女子のドリンク席バトル',                     // Japanese
            '걸스 드링크 좌석 배틀',                        // Korean
            'CUỘC CHIẾN GHẾ NGỒI CỦA CÁC CÔ GÁI',       // Vietnamese
            'BATALLA POR EL ASIENTO DE BEBIDA DE CHICAS',  // Spanish
            '女孩饮品座位大战',                             // Chinese
            'MÄDELS-GETRÄNKE-SITZ-SCHLACHT',                // German
            'BATAILLE DE SIÈGE À BOISSON DES FILLES',       // French
            'BATALHA PELO ASSENTO DE BEBIDA DAS GAROTAS'    // Portuguese
        ];

        this.title2 = [
            'BEDROOM FIGHT ON VACATION',          // English
            'БОЙ В СПАЛЬНЕ НА ОТДЫХЕ',            // Russian
            'バケーションのベッドルームファイト',       // Japanese
            '휴가 중 침실 배틀',          // Korean
            'TRẬN ĐẤU GIÀNH PHÒNG NGỦ KỲ NGHỈ', // Vietnamese
            'PELEA DE DORMITORIO EN VACACIONES',             // Spanish
            '度假中的卧室大战',                   // Chinese
            'SCHLAFZIMMERKAMPF IM URLAUB',        // German
            'COMBAT DE CHAMBRE EN VACANCES',          // French
            'LUTA NO QUARTO NAS FÉRIAS'    // Portuguese
        ];
        
        this.tyena = [
            'The frog is my boyfriend',             // English
            'Лягушка — мой парень',                 // Russian
            'カエルは私の彼氏です',                    // Japanese
            '개구리는 내 남자친구야',                  // Korean
            'Con ếch là bạn trai tôi',              // Vietnamese
            'La rana es mi novio'                   // Spanish
        ];
        
        this.snow = [
            'Taylor\'s burps scare me!',        // English
            'От рыгачек Тейлор мне страшно!',            // Russian
            'テイラーのゲップ、マジで怖い！',     // Japanese
            '테일러 트림이 무서워!',       // Korean
            'Tiếng ợ của Taylor làm tôi sợ!',         // Vietnamese
            '¡Los eructos de Taylor me asustan!',                   // Spanish
            '泰勒的嗝让我害怕!',                   // Chinese
            'Taylors Rülpser machen mir Angst!',        // German
            'Les rots de Taylor me font peur!',          // French
            'Os arrotos da Taylor me assustam!'    // Portuguese
        ];
        
        this.balla = [
            'Billie\'s snoring loud!',        // English
            'Билли храпит громко!',          // Russian
            'ビリーのいびきがうるさい！',      // Japanese
            '빌리 코골이 시끄럽다!',           // Korean
            'Billie ngáy to quá!',          // Vietnamese
            '¡Billie ronca muy fuerte!',     // Spanish
            '比莉打鼾好响!',                   // Chinese
            'Billie schnarcht laut!',        // German
            'Billie ronfle fort!',          // French
            'Billie está roncando alto!'    // Portuguese
        ];

        this.airel = [
            'I need legs more than voice',                  // English
            'Мне нужны ноги больше, чем голос',             // Russian
            '私は声よりも足が必要です',                        // Japanese
            '나는 목소리보다 다리가 더 필요해',               // Korean
            'Tôi cần đôi chân hơn là giọng nói',             // Vietnamese
            'Necesito piernas más que voz'                  // Spanish
        ];

        this.cindela = [
            'I love my clogs than Prince',                 // English
            'Я люблю свои сабо больше, чем Принца',        // Russian
            '私は王子より自分の木靴が好き',                      // Japanese
            '나는 왕자보다 내 나막신을 더 사랑해',               // Korean
            'Tôi yêu đôi guốc của mình hơn là Hoàng tử',    // Vietnamese
            'Amo mis zuecos más que al Príncipe'           // Spanish
        ];

        this.finna = [
            'I love Ogre more than Men',                     // English
            'Я люблю Огра больше, чем Людей',                // Russian
            '私は人間よりオーガの方が好き',                       // Japanese
            '나는 인간보다 오우거를 더 사랑해',                  // Korean
            'Tôi yêu Ogre hơn đàn ông',                // Vietnamese
            'Amo al Ogro más que a los Hombres'              // Spanish
        ];

        this.instruc = [
            'Find destiny for beauties',              // English
            'Найди судьбу для красавиц',              // Russian
            '美女たちの運命を見つけて',                // Japanese
            '미녀들을 위한 운명을 찾아줘',              // Korean
            'Tìm định mệnh cho các người đẹp',         // Vietnamese
            'Encuentra el destino para las bellezas'  // Spanish
        ];
    }

    getTitleText(level) {
        if (level == 2) {
            return this.title2[this.language];
        }
        return this.title[this.language];
    }

    getTyenaText() {
        return this.tyena[this.language];
    }
    
    getNotNextText() {
        return this.snow[this.language];
    }
    
    getBedroomText() {
        return this.balla[this.language];
    }
    
    getAirelText() {
        return this.airel[this.language];
    }
    
    getCindelaText() {
        return this.cindela[this.language];
    }
    
    getFinnaText() {
        return this.finna[this.language];
    }
    
    getInstrucText() {
        return this.instruc[this.language];
    }
    // getTapToAttack() {
    //     return this.tapToAttack[this.language];
    // }

    // getDragToMove() {
    //     return this.dragToMove[this.language];
    // }

    // getReady() {
    //     return this.ready[this.language];
    // }

    // getFight() {
    //     return this.fight[this.language];
    // }

    // getLanguage() {
    //     var lang = 'VI';
    //     switch (this.language) {
    //         case this.VI:
    //             lang = 'VI';
    //             break;
    //         case this.EN:
    //             lang = 'EN';
    //             break;
    //         case this.JA:
    //             lang = 'JP';
    //             break;
    //         case this.KO:
    //             lang = 'KR';
    //             break;
    //         case this.TW:
    //             lang = 'TW';
    //             break;
    //         case this.DE:
    //             lang = 'DE';
    //             break;
    //         case this.ES:
    //             lang = 'ES';
    //             break;
    //         case this.PT:
    //             lang = 'PT';
    //             break;
    //         case this.RU:
    //             lang = 'RU';
    //             break;
    //         case this.HI:
    //             lang = 'HI';
    //             break;
    //         case this.AR:
    //             lang = 'AR';
    //             break;
    //         case this.ID:
    //             lang = 'ID';
    //             break;
    //         case this.PH:
    //             lang = 'PH';
    //             break;
    //         case this.TH:
    //             lang = 'TH';
    //             break;
    //     }
    //     return lang;
    // }
}
var language = new Language();
export default language;