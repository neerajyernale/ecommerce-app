import {
  Component,
  ChangeDetectionStrategy,
  signal,
  computed,
  linkedSignal,
  input,
  output,
  effect,
  afterNextRender,
  viewChild,
  ElementRef
} from '@angular/core';

import { NgOptimizedImage } from '@angular/common';

import {
  LucideAngularModule,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ArrowRight
} from 'lucide-angular';

import { HeroSlide } from
  '../../models/hero-slide.model';

@Component({
  selector: 'app-hero-banner',

  imports: [
    NgOptimizedImage,
    LucideAngularModule
  ],

  templateUrl: './hero-banner.html',

  styleUrl: './hero-banner.scss',

  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroBanner {


  readonly slides = input.required<HeroSlide[]>();

  readonly autoPlay = input(true);

  readonly interval = input(5000);



  readonly slideChanged = output<HeroSlide>();

  readonly exploreClicked = output<HeroSlide>();


  

  readonly PreviousIcon = ChevronLeft;

  readonly NextIcon = ChevronRight;

  readonly PauseIcon = Pause;

  readonly PlayIcon = Play;

  readonly ArrowIcon = ArrowRight;


  
  readonly activeIndex = linkedSignal(() => {

    this.slides();

    return 0;

  });

  readonly isPaused = signal(false);

  readonly isHovered = signal(false);

  readonly hasFocus = signal(false);

  private readonly browserReady = signal(false);


  
  readonly totalSlides = computed(() =>
    this.slides().length
  );

  readonly activeSlide = computed(() =>
    this.slides()[this.activeIndex()] ?? null
  );

  readonly canAutoPlay = computed(() =>

    this.browserReady() &&
    this.autoPlay() &&
    !this.isPaused() &&
    !this.isHovered() &&
    !this.hasFocus() &&
    this.totalSlides() > 1

  );


  

  readonly carouselContainer =
    viewChild<ElementRef<HTMLElement>>(
      'carouselContainer'
    );


 

  constructor() {

    afterNextRender(() => {

      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (reducedMotion) {

        this.isPaused.set(true);

      }

      this.browserReady.set(true);

    });


    
    effect((onCleanup) => {

      if (!this.canAutoPlay()) {

        return;

      }

      const duration = Math.max(
        1000,
        this.interval()
      );

      const timer = setInterval(() => {

        this.next();

      }, duration);


      
      onCleanup(() => {

        clearInterval(timer);

      });

    });

  }


 
  next(): void {

    const total = this.totalSlides();

    if (total < 2) return;

    const nextIndex =
      (this.activeIndex() + 1) % total;

    this.goToSlide(nextIndex);

  }


  previous(): void {

    const total = this.totalSlides();

    if (total < 2) return;

    const previousIndex =

      (
        this.activeIndex() - 1 + total
      ) % total;

    this.goToSlide(previousIndex);

  }


  goToSlide(index: number): void {

    
    if (
      index < 0 ||
      index >= this.totalSlides() ||
      index === this.activeIndex()
    ) {

      return;

    }

    this.activeIndex.set(index);

    const slide = this.activeSlide();

    if (slide) {

      this.slideChanged.emit(slide);

    }

  }


  
  togglePause(): void {

    this.isPaused.update(value => !value);

  }


  

  exploreCollection(): void {

    const slide = this.activeSlide();

    if (slide) {

      this.exploreClicked.emit(slide);

    }

  }


  
  onKeyDown(event: KeyboardEvent): void {

    if (event.key === 'ArrowRight') {

      event.preventDefault();

      this.next();

    }

    if (event.key === 'ArrowLeft') {

      event.preventDefault();

      this.previous();

    }

  }



  onFocusOut(event: FocusEvent): void {

    const container =
      this.carouselContainer()?.nativeElement;

    const nextElement =
      event.relatedTarget as Node | null;

    if (!container?.contains(nextElement)) {

      this.hasFocus.set(false);

    }

  }

}