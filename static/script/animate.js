import { engine, animate } from 'https://esm.sh/animejs'

engine.speed = 1.5;
engine.defaults.persist = true;

var rotation = 0;
export function rotate(elementDOM) {
    rotation += 0.5;
    animate(elementDOM, { rotate: `${rotation}turn` });
}

export function showhide(elementDOM) {
    var option_menu = elementDOM.querySelector('div.option');
    animate(
        option_menu,
        {
            direction: 'reverse',
            clipPath: 'inset(0)', 
            opacity: 1,
        }
    )
    /*if(!sh_anim.reversed) {
        sh_anim.play();
    } else {
        sh_anim.reverse();
    }*/
}