import { Directive, ElementRef, HostListener, Input, Renderer2, OnInit } from '@angular/core';

@Directive({
  selector: '[appRotate]',
  standalone: true,
  exportAs: 'appRotate',
})
export class RotateDirective implements OnInit {
  @Input() step: string = '10';
  @Input() rotate: string = '0';

  private currentRotation: number = 0;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
  ) {}

  ngOnInit() {
    this.currentRotation = parseInt(this.rotate) || 0;
    this.updateRotation();
  }

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent) {
    event.stopPropagation();

    const stepValue = parseInt(this.step) || 10;
    const tagName = this.el.nativeElement.tagName.toLowerCase();
    let direction = tagName === 'h3' ? -1 : 1;

    if (event.shiftKey) {
      direction *= -1;
    }

    this.currentRotation += stepValue * direction;

    this.updateRotation();
  }

  // Método público para volver a 0 (Posición inicial)
  public reset() {
    this.currentRotation = 0;
    this.updateRotation();
  }

  private updateRotation() {
    this.renderer.setStyle(
      this.el.nativeElement,
      'transform',
      `rotate(${this.currentRotation}deg)`,
    );
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'transform 0.3s ease');
    // Para que elementos h3 no ocupen todo el ancho al rotar:
    this.renderer.setStyle(this.el.nativeElement, 'display', 'inline-block');
  }
}
