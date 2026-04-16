// let num = 0

// while (num  <  10001){
//     console.log(num);
//     num++;
// }
// console.log(num);

// const list = document.querySelector('ol')
// let num = 10

//1 - usul
// while (num > 0) {
//     const list_item = document.createElement('li')
//     list_item.textContent = 'hello'
//     list.append(list_item)
//     num = num - 1
// }

//2-usul
const list1 = document.querySelector('ol')
let num1 = 10
// do {
//     const list_item1 = document.createElement('li')
//     list_item1.textContent = 'hello'
//     list1.append(list_item1)
//     num1 = num1 - 1
// }
// while (num1 > 0)

//3-usul

const arr = Array.from({length:100})
// for(key of arr){
//       const list_item1 = document.createElement('li')
//     list_item1.textContent = 'hello'
//     list1.append(list_item1)
//     num1 = num1 - 1
// }



// for (let i = 0; i < arr.length; i++) {
//     const list_item1 = document.createElement('li');
//     list_item1.textContent = 'hello';
//     list1.append(list_item1);
//     num1 = num1 - 1;
// }

arr.forEach((_) => {
    const list_item1 = document.createElement('li');
    list_item1.textContent = 'hello';
    list1.append(list_item1);
    num1 = num1 - 1;
});
