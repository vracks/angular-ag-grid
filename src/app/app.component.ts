import { Component } from '@angular/core';
import type { ColDef } from 'ag-grid-community';

interface StockRow {
  symbol: string;
  name: string;
  price: number;
  change: number; // percentage
  volume: number;
  marketCap: number; // in billions
  sector: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Stock Grid App';

  defaultColDef: ColDef = {
    sortable: true,
    filter: true,
    resizable: true,
    minWidth: 120
  };

  columnDefs: ColDef<StockRow>[] = [
    { headerName: 'Symbol', field: 'symbol', width: 110, pinned: 'left' },
    { headerName: 'Company', field: 'name', flex: 1 },
    { headerName: 'Sector', field: 'sector', width: 150 },
    {
      headerName: 'Price',
      field: 'price',
      width: 130,
      type: 'rightAligned',
      valueFormatter: params => `$${params.value.toFixed(2)}`
    },
    {
      headerName: 'Change',
      field: 'change',
      width: 130,
      type: 'rightAligned',
      valueFormatter: params => `${params.value >= 0 ? '+' : ''}${params.value.toFixed(2)}%`,
      cellClass: params => (params.value >= 0 ? 'cell-pos' : 'cell-neg')
    },
    {
      headerName: 'Volume',
      field: 'volume',
      width: 140,
      type: 'rightAligned',
      valueFormatter: params => Intl.NumberFormat().format(params.value)
    },
    {
      headerName: 'Market Cap',
      field: 'marketCap',
      width: 160,
      type: 'rightAligned',
      valueFormatter: params => `$${params.value.toFixed(2)}B`
    }
  ];

  rowData: StockRow[] = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 225.12, change: 1.24, volume: 73451221, marketCap: 3500.45, sector: 'Technology' },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: 430.33, change: -0.45, volume: 28512344, marketCap: 3201.22, sector: 'Technology' },
    { symbol: 'GOOGL', name: 'Alphabet Inc. (Class A)', price: 178.56, change: 0.78, volume: 18765432, marketCap: 2250.18, sector: 'Communication Services' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 182.44, change: 2.15, volume: 40234567, marketCap: 1950.72, sector: 'Consumer Discretionary' },
    { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 123.78, change: -1.12, volume: 52233456, marketCap: 3060.91, sector: 'Technology' },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 245.97, change: 3.64, volume: 61234567, marketCap: 780.55, sector: 'Consumer Discretionary' },
    { symbol: 'META', name: 'Meta Platforms, Inc.', price: 512.30, change: 0.12, volume: 19876543, marketCap: 1310.34, sector: 'Communication Services' },
    { symbol: 'JPM', name: 'JPMorgan Chase & Co.', price: 210.23, change: -0.28, volume: 11234567, marketCap: 610.12, sector: 'Financials' },
    { symbol: 'V', name: 'Visa Inc.', price: 280.40, change: 0.58, volume: 9876543, marketCap: 580.67, sector: 'Financials' },
    { symbol: 'UNH', name: 'UnitedHealth Group Inc.', price: 540.12, change: -0.73, volume: 6543210, marketCap: 500.45, sector: 'Health Care' }
  ];
}
