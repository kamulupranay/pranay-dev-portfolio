import { Component, AfterViewInit, OnDestroy, inject } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { NavbarComponent } from "./components/navbar/navbar.component";
import { HeroComponent } from "./components/hero/hero.component";
import { AboutComponent } from "./components/about/about.component";
import { SkillsComponent } from "./components/skills/skills.component";
import { ExperienceComponent } from "./components/experience/experience.component";
import { AchievementsComponent } from "./components/achievements/achievements.component";
import { ProjectsComponent } from "./components/projects/projects.component";
import { ServicesComponent } from "./components/services/services.component";
import { EducationComponent } from "./components/education/education.component";
import { ContactComponent } from "./components/contact/contact.component";
import { FooterComponent } from "./components/footer/footer.component";

@Component({
  selector: "app-portfolio",
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ExperienceComponent,
    AchievementsComponent,
    ProjectsComponent,
    ServicesComponent,
    EducationComponent,
    ContactComponent,
    FooterComponent,
  ],
  template: `<app-navbar />
    <main>
      <app-hero /><app-about /><app-skills /><app-experience /><app-achievements /><app-projects /><app-services /><app-education /><app-contact />
    </main>
    <app-footer />`,
  styleUrl: "./app.component.scss",
})

export class PortfolioComponent implements AfterViewInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private revealObserver?: IntersectionObserver;
  ngAfterViewInit() {
    if (typeof IntersectionObserver !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const targets = document.querySelectorAll(".hero-copy, .visual, .section-head, .about-grid > *, .stat, .skill-card, .timeline-item, .achievement, .project-card, .service-grid article, .education-grid article, .contact-grid > *");
      targets.forEach((target, index) => {
        target.classList.add("motion-reveal");
        (target as HTMLElement).style.setProperty("--reveal-delay", `${(index % 4) * 75}ms`);
      });
      this.revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
      targets.forEach((target) => this.revealObserver?.observe(target));
    }
    const fragment = this.route.snapshot.data["fragment"] as string | undefined;
    if (fragment) {
      setTimeout(
        () =>
          document
            .getElementById(fragment)
            ?.scrollIntoView({ behavior: "smooth", block: "start" }),
        100,
      );
    }
  }
  ngOnDestroy() { this.revealObserver?.disconnect(); }
}
