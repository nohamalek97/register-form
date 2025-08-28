import { Component, ViewChild, ElementRef } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { Chart, ChartType, ChartOptions, registerables, ChartData } from 'chart.js';
import { CommonModule } from '@angular/common';
import data from '../../assets/data/db.json';
import { ChartJSON } from '../../models/chart.model';

Chart.register(...registerables);

@Component({
  selector: 'app-chart',
  standalone: true,
  imports: [HttpClientModule, CommonModule],
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.css']
})
export class ChartComponent {

  @ViewChild('chartCanvas') chartCanvas!: ElementRef;
  chart!: Chart;
  chartData: ChartJSON = data;

  chartLabels: string[] = [];

  chartType: ChartType = 'line';
  chartOptions: ChartOptions = {
    responsive: true
  };

  ngAfterViewInit(): void {
    this.loadChart();
  }

  loadChart(): void {
    this.chartLabels = data.labels;
    this.chartData = { labels: this.chartLabels, datasets: data.datasets };

    const ctx = this.chartCanvas.nativeElement.getContext('2d');
    if (ctx) {
      if (this.chart) {
        this.chart.destroy();
      }
      this.chart = new Chart(ctx, {
        type: this.chartType,
        data: this.chartData,
        options: this.chartOptions
      });
    }
  }

  changeChartType(type: ChartType): void {
    this.chartType = type;
    this.loadChart();
  }
}