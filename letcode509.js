var fib = function(n) {
    if(n <=2 && n>0 ){
        return 1;
    }else if(n == 0){
        return 0;
    }
    return fib(n-1)+fib(n-2);
};