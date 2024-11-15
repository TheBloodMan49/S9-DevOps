import { Injectable } from '@angular/core';
import {RestService} from "./rest.service";
import {StateService} from "./state.service";

@Injectable({
  providedIn: 'root'
})
export class GameService {


  public constructor(private readonly rest: RestService, private readonly currentGame: StateService) { }

  public getRestService(): RestService {
    return this.rest;
  }

  public getStateService(): StateService {
    return this.currentGame;
  }
}
