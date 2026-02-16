// function debounce(func,wait){
//     let timer;
//     return function (...args){
//         clearTimeout(timer);
//         const context = this;
//         timer = setTimeout(()=>func.apply(context,args),wait);
//     };
// }

function debounce(func, wait=0){
    let timer = null;

    const debounced= function(...args){
        const context =this;
        clearTimeout(timer);
        timer = setTimeout(()=>{
            timer=null;
            func.apply(context,args)
        }, wait);
    }

    debounced.cancel = () => clearTimeout(timer);
    debounced.flush = () => {
        if(timer !==null){
            timer=null;
            func.apply(this,arguments);
        }
    };

    return debounced;
}
function log(msg){
    console.log(msg);
}
const debouncedLog = debounce(log,50);
// debouncedLog('call 1');
setTimeout(()=> debouncedLog('call 1 '),0);
setTimeout(()=> debouncedLog('call 2 '),100);
setTimeout(()=> debouncedLog('call 3 '),500);



