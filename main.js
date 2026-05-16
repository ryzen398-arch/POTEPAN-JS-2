const display = document.getElementById("calcarea");
const numBtns = document.querySelectorAll(".numbtn");
const operateBtns = document.querySelectorAll(".operatebtn");
const resetBtn = document.querySelector(".resetbtn");
const equalBtn = document.querySelector(".equalbtn");

let sum = "";
const operators = ["+", "-", "*", "/"];     //演算子一覧をここで定義する

console.log(display);       //確認用

numBtns.forEach(btn => {        //querySelecterAllなどで取得した値を一つずつ取るためのもの。btnは押された数字を入れる変数
    btn.addEventListener("click", () => {       //クリックされたときの動作を決める
        const value = btn.value;
        const parts = sum.split(/[\+\-\*\/]/);      //splitは、文字列を指定した区切り文字で分割し、その結果を配列として返すメソッド
        const currentNumber = parts[parts.length - 1];      //-1することによってpartsの要素の最後の要素を取り出せる

        if (value === "." && currentNumber.includes(".")) {     //ここでさっき取得した最後の要素に小数点があるなら.(ドット)を打てないようにする(ここで連続して小数点を打てないようにもしている)
            return;
        }

        if (value === "." && sum === "") {      //これは最初に小数点から始めれないようにするやつ
            return;
        }

        if (value === "." &&        //最後が演算子ならその次には.(ドット)を打てないようにしている
            operators.includes(sum.slice(-1))
        ) {
            return;
        }
        sum += btn.value;       //ここで式をまとめる

        display.value = sum;        //そしてここでまとめた式を表示する
    });
});
operateBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const lastChar = sum.slice(-1);     //これは計算式の最後の一文字を取得する

        if (sum === "") {       //ここで最初に演算子からは押せないようにしている
            return;
        }

        if (operators.includes(lastChar)) {     //ここで最後の文字が演算子なら新しい演算子を入力できなくする
            return;
        }
        sum += btn.value;

        display.value = sum;
    });
});

resetBtn.addEventListener("click", () => {
    sum = "";       //ここでクリックされたら内部の変数を空にする

    display.value = "";     //こっちは表示のほうを空にする(0になる)
});

equalBtn.addEventListener("click", () => {
    const lastChar = sum.slice(-1);

    if (operators.includes(lastChar)) {     //これは最後が演算子の場合計算できなくする
        return;
    }
    sum = eval(sum);        //ここで今まで取得してきた文字列を計算する

    display.value = sum;
});