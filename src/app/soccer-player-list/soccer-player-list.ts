import { Component, computed, signal } from '@angular/core';
import { inject } from '@angular/core';
import { SoccerPlayer } from '../services/soccer-player';
import{ ContentEvent} from '../../shared/models/soccer-player';
import { SoccerPlayerListItem } from '../soccer-player-list-item/soccer-player-list-item';
import {SlicePipe } from '@angular/common';
import { Highlight } from '../directives/highlight';
import { Saved } from '../services/saved';
import { RouterLink } from '@angular/router';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
@Component({
  imports: [SoccerPlayerListItem, SlicePipe, Highlight, RouterLink, MatProgressBarModule, MatPaginatorModule],
  selector: 'app-soccer-player-list',
  styleUrl: './soccer-player-list.css',
  templateUrl: './soccer-player-list.html',
})
export class SoccerPlayerListComponent {
  readonly players = inject(SoccerPlayer).playersList;
  readonly barcelonaPlayers = inject(SoccerPlayer).barcelonaPlayers;
  readonly barcelonaForwards = inject(SoccerPlayer).barcelonaForwards;
  readonly playerService = inject(SoccerPlayer);
  readonly savedService = inject(Saved);
  private snackBar = inject(MatSnackBar);
  readonly savedPlayers = computed(() =>
    this.players().filter((player) => this.savedService.savedIds().includes(player.id)),
  );
  readonly filteredPlayers = computed(() =>
    this.players().filter(
      (player) =>
        this.savedService.selectedPosition() === 'All' ||
        player.position === this.savedService.selectedPosition(),
    ),
  );
  readonly pageIndex = signal(0);
  readonly pageSize = signal(10);
  readonly paginatedPlayers = computed(() => {
    const start = this.pageIndex() * this.pageSize();
    const end = start + this.pageSize();
    return this.filteredPlayers().slice(start,end);
  });

onPositionChange(position: string): void {
  this.savedService.setPosition(position);
  this.pageIndex.set(0);
}
  onPage(event: PageEvent): void {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);

  }

  onPlayerEvent(event: ContentEvent): void {
    this.playerService.removePlayer(event.id);
    this.snackBar.open('Player deleted succesfully.', 'OK', {
      duration:3000
    });
  }
}
