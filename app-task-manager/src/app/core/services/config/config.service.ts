import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, mergeMap, of } from 'rxjs';
import { environment } from '@env/environment.dev';

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  private config: any;
  private STORAGE_KEY = 'appConfig';

  constructor(private httpClient: HttpClient) { }

  public getConfig(): Observable<any> {
    return this.httpClient
      .get(this.getConfigFile(), {
        observe: 'response',
      })
      .pipe(
        catchError((error) => {
          console.log(error);
          return of(null);
        }),
        mergeMap((response) => {
          if (response && response.body) {
            this.config = response.body;
            this.setConfigToStorage(this.config);
            return of(this.config);
          } else {
            return of(null);
          }
        })
      );
  }

  public getValue(key: string): any {
    if (this.config && this.config[key] !== undefined) {
      return this.config[key];
    }

    const storedConfig = this.getConfigFromStorage();
    if (storedConfig && storedConfig[key] !== undefined) {
      return storedConfig[key];
    }

    return null;
  }


  private getConfigFromStorage(): any {
    const storedConfig = sessionStorage.getItem(this.STORAGE_KEY);
    return storedConfig ? JSON.parse(storedConfig) : null;
  }

  private setConfigToStorage(config: any): void {
    sessionStorage.setItem(this.STORAGE_KEY, JSON.stringify(config));
  }

  private getConfigFile(): string {
    return environment.configFile;
  }
}
