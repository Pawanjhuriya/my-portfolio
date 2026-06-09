import { Component, AfterViewInit, ElementRef, ViewChild, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-background',
  standalone: true,
  templateUrl: './background.component.html',
  styleUrls: ['./background.component.scss']
})
export class BackgroundComponent implements AfterViewInit, OnDestroy {
  @ViewChild('net') netRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('dot') dotRef!: ElementRef<HTMLElement>;
  @ViewChild('ring') ringRef!: ElementRef<HTMLElement>;

  private raf = 0;
  private W = 0; private H = 0;
  private pts: { x: number; y: number; vx: number; vy: number }[] = [];
  private pm = { x: -999, y: -999 };
  private mx = 0; private my = 0; private rx = 0; private ry = 0;
  private isTouch = matchMedia('(pointer:coarse)').matches;

  private onResize = () => this.resize();
  private onMove = (e: MouseEvent) => {
    this.pm.x = e.clientX; this.pm.y = e.clientY;
    this.mx = e.clientX; this.my = e.clientY;
    if (!this.isTouch) {
      this.dotRef.nativeElement.style.left = this.mx + 'px';
      this.dotRef.nativeElement.style.top = this.my + 'px';
    }
  };

  ngAfterViewInit(): void {
    this.resize();
    window.addEventListener('resize', this.onResize);
    window.addEventListener('mousemove', this.onMove);
    if (!this.isTouch) {
      this.attachCursorHover();
      this.cursorLoop();
    }
    this.draw();
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('mousemove', this.onMove);
  }

  private resize(): void {
    const cv = this.netRef.nativeElement;
    this.W = cv.width = window.innerWidth;
    this.H = cv.height = window.innerHeight;
    const count = Math.min(90, Math.floor((this.W * this.H) / 16000));
    this.pts = Array.from({ length: count }, () => ({
      x: Math.random() * this.W, y: Math.random() * this.H,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4
    }));
  }

  private draw = (): void => {
    const ctx = this.netRef.nativeElement.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, this.W, this.H);
    for (const p of this.pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > this.W) p.vx *= -1;
      if (p.y < 0 || p.y > this.H) p.vy *= -1;
    }
    for (let i = 0; i < this.pts.length; i++) {
      const a = this.pts[i];
      for (let j = i + 1; j < this.pts.length; j++) {
        const b = this.pts[j];
        const dl = Math.hypot(a.x - b.x, a.y - b.y);
        if (dl < 130) {
          ctx.strokeStyle = `rgba(201,168,106,${(1 - dl / 130) * 0.18})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      const md = Math.hypot(a.x - this.pm.x, a.y - this.pm.y);
      if (md < 160) {
        ctx.strokeStyle = `rgba(201,168,106,${(1 - md / 160) * 0.4})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(this.pm.x, this.pm.y); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(201,168,106,.55)';
      ctx.beginPath(); ctx.arc(a.x, a.y, 1.6, 0, 7); ctx.fill();
    }
    this.raf = requestAnimationFrame(this.draw);
  };

  private cursorLoop = (): void => {
    this.rx += (this.mx - this.rx) * 0.18;
    this.ry += (this.my - this.ry) * 0.18;
    this.ringRef.nativeElement.style.left = this.rx + 'px';
    this.ringRef.nativeElement.style.top = this.ry + 'px';
    requestAnimationFrame(this.cursorLoop);
  };

  private attachCursorHover(): void {
    const ring = this.ringRef.nativeElement;
    const dot = this.dotRef.nativeElement;
    document.addEventListener('mouseover', (e) => {
      const t = e.target as HTMLElement;
      if (t.closest('a,.tech,.proj,.btn-x,.stat,.svc,.quote,.send,input,textarea,.nav-links a')) {
        ring.style.width = '60px'; ring.style.height = '60px'; ring.style.opacity = '1';
        dot.style.width = '4px'; dot.style.height = '4px';
      }
    });
    document.addEventListener('mouseout', (e) => {
      const t = e.target as HTMLElement;
      if (t.closest('a,.tech,.proj,.btn-x,.stat,.svc,.quote,.send,input,textarea,.nav-links a')) {
        ring.style.width = '38px'; ring.style.height = '38px'; ring.style.opacity = '.6';
        dot.style.width = '8px'; dot.style.height = '8px';
      }
    });
  }
}
