const text = document.querySelector("#colorText");
//console.log(text);

const  color = document.querySelector("#colorPicker")

//カラーピッカーを操作した時の一連の操作(colorBg関数)
const colorBg = () => {
//console.log("colorBg関数発動");
document.body.style.backgroundColor = color.value;

text.textContent = color.value;


}

color.addEventListener("input",colorBg)