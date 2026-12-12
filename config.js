const CONFIG = {
  phones: ['[+998 94 367 44 44]', '[+998 93 780 63 64]'],
  address: '[RESTORAN MANZILI KIRITILADI]',
  telegram: '', instagram: '',            // to‘liq https://... havola
  open: 10, close: 23,
  delivery: 15000, freeFrom: 250000, minOrder: 45000, deliveryMin: 30,
  promoUntil: '31.12.2026',
  // id, nom [uz,ru,en], narxlar {dona:so‘m}, pishish, achchiqlik 0-3, reyting, turi, tavsif, tarkib
  menu: [
    ['classic',['Classic Golden','Классические золотые','Classic Golden'],{6:29000,10:45000,15:65000},[15,18],1,4.8,'classic',['Maxsus ziravorli klassik qarsildoq qanotlar','Классические хрустящие крылья со специями','Classic crispy wings with house spices'],true],
    ['spicy',['Spicy Fire','Острый огонь','Spicy Fire'],{6:32000,10:49000,15:69000},[17,20],3,4.7,'spicy',['Achchiq sous va maxsus marinad','Острый соус и фирменный маринад','Hot sauce and house marinade'],true],
    ['honey',['Honey Gold','Медовое золото','Honey Gold'],{6:35000,10:53000,15:74000},[18,20],0,4.9,'sweet',['Asal va maxsus sous bilan qoplangan','В меду и фирменном соусе','Coated in honey and house sauce']],
    ['bbq',['BBQ','Барбекю','BBQ'],{6:34000,10:51000,15:72000},[18,22],1,4.7,'sweet',['Dudlangan ta’mli barbekyu sousi','Соус барбекю с дымком','Smoky barbecue sauce']],
    ['garlic',['Garlic Parmesan','Чеснок и пармезан','Garlic Parmesan'],{6:37000,10:56000,15:79000},[18,22],0,4.8,'special',['Sarimsoq va pishloqli qoplama','Чесночно-сырная панировка','Garlic and cheese coating']],
    ['crispy',['Crispy Extra','Экстра хрустящие','Crispy Extra'],{6:33000,10:50000,15:70000},[16,20],1,4.6,'classic',['Juda qarsildoq qobiqli','С очень хрустящей корочкой','Extra crunchy crust']],
    ['lemon',['Lemon Pepper','Лимон и перец','Lemon Pepper'],{6:34000,10:52000,15:73000},[17,20],1,4.6,'classic',['Limon va qora murch','Лимон и чёрный перец','Lemon and black pepper'],false,true],
    ['chili',['Sweet Chili','Сладкий чили','Sweet Chili'],{6:35000,10:54000,15:76000},[18,21],2,4.7,'sweet',['Shirin va achchiq sous uyg‘unligi','Сладко-острый соус','Sweet and hot sauce'],false,true],
    ['double',['Double Gold','Двойное золото','Double Gold'],{20:89000,30:129000},[20,25],1,4.9,'special',['Katta porsiyadagi oltin qanotlar','Большая порция золотых крыльев','A big share of golden wings']],
    ['oltin',['Oltin Qanot Special','Олтин Канот Спешл','Oltin Qanot Special'],{25:119000},[22,27],2,5,'special',['Restoranning maxsus retsepti','Фирменный рецепт ресторана','Our signature recipe'],true]
  ]
};
