import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {

  routeValue:any;
  subMenuValue:any;

  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    this.routeValue = this.route.snapshot.paramMap.get('id');
    this.subMenuValue = this.route.snapshot.paramMap.get('submenu');
    console.log(this.subMenuValue);
    console.log(this.routeValue);
  }
}
