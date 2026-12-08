import { Component, computed, inject, input, OnInit, OnDestroy } from '@angular/core';
import { SoccerPlayer } from '../services/soccer-player';
import { Saved } from '../services/saved';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
  imports: [],
  selector: 'app-soccer-player-detail',
  styleUrl: './soccer-player-detail.css',
  templateUrl: './soccer-player-detail.html',
})
export class SoccerPlayerDetail implements OnInit, OnDestroy {
  id = input.required<string>();
  private playerService = inject(SoccerPlayer);
  readonly savedService = inject(Saved);
  private snackBar = inject(MatSnackBar);
  private openedAt = 0;
  private playerName = '';
  player = computed(() =>
    this.playerService.playersList().find((player) => player.id === Number(this.id())),
  );
  toggleSaved(id: number): void {
    this.savedService.toggle(id);

    if (this.savedService.isSaved(id)) {
      this.snackBar.open('Player saved successfully.', 'OK', {
        duration: 3000,
      });
    } else {
      this.snackBar.open('Player removed from saved players.', 'OK', {
        duration: 3000,
      });
    }
  }

  ngOnInit(): void {
    const id = this.id();
    const player = this.playerService.playersList().find((player) => player.id === Number(id));
    this.playerName = player?.name ?? 'Unknown';
    this.openedAt = Date.now();
    console.log('[lifecycle] opened:', player?.name);
  }
  ngOnDestroy(): void {
    const seconds = Math.round((Date.now() - this.openedAt) / 1000);

    console.log(`[lifecycle] closed: ${this.playerName} after ${seconds} seconds`);
  }
}
