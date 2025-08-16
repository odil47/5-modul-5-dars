let ism = prompt('Ismingizni kiriting..!');

let harf = prompt('Bironta harf kiriting..!');

let qidirish = ism.includes(harf)

if (qidirish == true) {
    alert(ism + ' Ismining ichida ' + harf + ' harfi mavjud..!')
} 
else{
    alert(ism + ' Ismining ichida ' + harf + ' harfi mavjud emas..!')
}