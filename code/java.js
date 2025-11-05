let title=document.querySelector('.title')
let xscore=document.getElementById('xscore');
let oscore=document.getElementById('oscore');
let x1=0;
let o1=0;
let turn='x';
function tyxo(id){
    let element=document.getElementById(id);
    if(turn=='x'&&element.innerHTML==''){
        element.innerHTML='x';
        turn='o';
        title.innerHTML=turn;
    }
    else if(turn=='o'&&element.innerHTML==''){
        element.innerHTML='o';
        turn='x';
        title.innerHTML=turn; 
    }
    win();
}
let arr=[];
    for(let i=1;i<10;i++){
    arr[i]=document.getElementById('o'+i);
    }  
function ee(n1){
        if(arr[n1].innerHTML=='x'){
        x1+=1
        xscore.innerHTML=`${x1}`
        turn='x'
        }
        else if(arr[n1].innerHTML=='o'){
        o1+=1
        oscore.innerHTML=`${o1}`
        turn='o'
        }
        title.innerHTML=`${arr[n1].innerHTML} win`;
        let k= setInterval(function(){title.innerHTML+='.'},1000)
        setTimeout(function(){
            arr[1].innerHTML='';
            arr[2].innerHTML='';
            arr[3].innerHTML='';
            arr[4].innerHTML='';
            arr[5].innerHTML='';
            arr[6].innerHTML='';
            arr[7].innerHTML='';
            arr[8].innerHTML='';
            arr[9].innerHTML='';
            title.innerHTML=`<p><span>X O </span>Game</p>`
            clearInterval(k);
        },3000)
}
function win(){
    if(arr[1].innerHTML==arr[2].innerHTML&&arr[2].innerHTML==arr[3].innerHTML &&arr[1].innerHTML!=''){
        ee(1);
    }
    else if(arr[4].innerHTML==arr[5].innerHTML&&arr[5].innerHTML==arr[6].innerHTML &&arr[4].innerHTML!=''){
        ee(5);
    }
    else if(arr[7].innerHTML==arr[8].innerHTML&&arr[8].innerHTML==arr[9].innerHTML &&arr[8].innerHTML!=''){
        ee(7);
    }
    else if(arr[1].innerHTML==arr[4].innerHTML&&arr[4].innerHTML==arr[7].innerHTML &&arr[1].innerHTML!=''){
        ee(1);
    }
    else if(arr[2].innerHTML==arr[5].innerHTML&&arr[5].innerHTML==arr[8].innerHTML &&arr[8].innerHTML!=''){
        ee(8);
    }
    else if(arr[3].innerHTML==arr[6].innerHTML&&arr[6].innerHTML==arr[9].innerHTML &&arr[6].innerHTML!=''){
        ee(6);
    }
    else if(arr[1].innerHTML==arr[5].innerHTML&&arr[5].innerHTML==arr[9].innerHTML &&arr[5].innerHTML!=''){
        ee(5);
    }
    else if(arr[3].innerHTML==arr[5].innerHTML&&arr[5].innerHTML==arr[7].innerHTML &&arr[7].innerHTML!=''){
        ee(7);
    }
    else if(arr[1].innerHTML!=''&&arr[2].innerHTML!=''&&arr[9].innerHTML!=''&&arr[3].innerHTML!=''&&
        arr[4].innerHTML!=''&&arr[5].innerHTML!=''&&arr[6].innerHTML!=''&&arr[7].innerHTML!=''&&
        arr[8].innerHTML!=''
    ){
            arr[1].innerHTML='';
            arr[2].innerHTML='';
            arr[3].innerHTML='';
            arr[4].innerHTML='';
            arr[5].innerHTML='';
            arr[6].innerHTML='';
            arr[7].innerHTML='';
            arr[8].innerHTML='';
            arr[9].innerHTML='';
            title.innerHTML=`<p><span>X O </span>Game</p>`
            turn='x'
    }
}
document.addEventListener('contextmenu',function(e){
    e.preventDefault()
})
document.addEventListener('keydown',function(e){
    if(e.key==='F12'||e.keycode===123){
        e.preventDefault()
    }
    if(e.ctrlKey&&e.shiftKey&&e.key==='I'||e.key==='i'||e.keycode===73){
        e.preventDefault()
    }
    if(e.ctrlKey&&e.shiftKey&&e.key==='J'||e.key==='j'||e.keycode===74){
        e.preventDefault()
    }
    if(e.ctrlKey&&e.key==='U'||e.key==='u'||e.keycode===85){
        e.preventDefault()
    }
})