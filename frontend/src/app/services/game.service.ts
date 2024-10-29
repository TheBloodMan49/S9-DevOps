import { Injectable } from '@angular/core';
import {RestService} from "./rest.service";
import {StateService} from "./state.service";
import {BoardState} from "../models/board-state";

@Injectable({
  providedIn: 'root'
})
export class GameService {


  public constructor(private readonly rest: RestService, private readonly currentGame: StateService) { }
}
