//export

//1.单个：直接跟上内容（变量，函数），切记要声明
var a=1;
var b=9;
export const age = a+b;

export function introduce(){
    console.log("111111111111111111111");
}



//2.多个

//3.默认导出
function eat(){
    console.log("当你调用这个函数的时候，你就开始吃大餐");
    
}
function eat2(){
    console.log("eat2");
    
}
export default {eat,eat2};

