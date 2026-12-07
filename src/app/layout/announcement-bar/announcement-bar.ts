import { afterNextRender, ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-announcement-bar',
  styleUrl: './announcement-bar.scss',
  templateUrl: './announcement-bar.html',
  changeDetection:ChangeDetectionStrategy.OnPush
})
export class AnnouncementBar {

  private readonly destroyRef =  inject(DestroyRef);
  readonly announcements =[
    'Find useful little things for your everyday',
    'A fresh mix of home, work and weekend finds',
    'Good products, easy browsing, no fuss'
  ];
  readonly currentIndex = signal(0);
  readonly ispaused = signal(false)

  readonly currentAnnouncement = computed(()=>
  this.announcements[this.currentIndex()]
  );

 
  

  constructor(){
    afterNextRender(()=>{
      if(
        window.matchMedia(
          '(prefers-reduced-motion:reduce)'
        ).matches
      ){
        this.ispaused.set(true)
      }
      const timer = setInterval(()=>{
        if(!this.ispaused()){
          this.next()
        }
      },5000)


      this.destroyRef.onDestroy(()=>{
        clearInterval(timer)
      });
       
    });
  }
   next(): void {
    this.currentIndex.update(index => (index + 1) % this.announcements.length);
  }
  previous():void{
    this.currentIndex.update(index=>(
      index -1 + this.announcements.length
    )%this.announcements.length
  )
  }
  togglePause():void{
    this.ispaused.update(value=>!value)
  }
}
