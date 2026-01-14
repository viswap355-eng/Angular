import { Directive, ElementRef, HostListener, Input,  } from '@angular/core';

@Directive({
  selector: '[appHighligght]',
})
export class Highligght {

  @Input() apphighligght ='';

  constructor(private el : ElementRef) { }

  @HostListener('mouseenter') onMouseEnter(){
    this.highlight(this.apphighligght || 'yellow')
  }

  @HostListener('mouseleave') onMouseleave(){
    this.highlight('');
  }

  private highlight(color:string){
    this.el.nativeElement.style.backgroundColor = color;
  }

}
