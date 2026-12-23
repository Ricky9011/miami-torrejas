import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { OrderService } from '../services/order.service';

@Component({
  selector: 'app-box-visualizer',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="box-visualizer" aria-label="Visualizador de bandeja artesanal">
      <div class="box-vis-header">
        <div>
          <span class="box-vis-eyebrow">🧺 Arma tu caja en vivo</span>
          <h3>Tu bandeja artesanal</h3>
        </div>
        <span class="box-vis-count" aria-live="polite">
          {{ orderService.totalPiecesCount() }} uds en total
        </span>
      </div>

      @if (orderService.boxPieces().length > 0) {
        <div class="box-tray" role="list" aria-label="Piezas seleccionadas en tu bandeja">
          @for (piece of orderService.boxPieces(); track piece.id) {
            <div class="box-piece" [attr.data-variant]="piece.variantId" role="listitem">
              <span class="piece-icon" aria-hidden="true">{{ piece.icon }}</span>
              <span class="piece-label">{{ piece.label }}</span>
              <span class="piece-qty">{{ piece.countLabel }}</span>
            </div>
          }
        </div>
      } @else {
        <div class="box-tray box-tray-empty">
          <p>Tu bandeja está vacía. Usa los botones <strong>+</strong> arriba para armar tu pedido.</p>
        </div>
      }

      @if (orderService.showMiniTrayTip()) {
        <div class="pairing-toast" role="status" aria-live="polite">
          <div class="pairing-copy">
            <strong>💡 Para 20+ personas</strong>, la bandeja de 24 Mini Torrejas rinde más y es más fácil de servir.
          </div>
          <div class="pairing-actions">
            <button type="button" class="pairing-cta" (click)="orderService.switchToMiniTray()">
              Cambiar a Bandeja Mini
            </button>
            <button type="button"
                    class="pairing-dismiss"
                    aria-label="Cerrar sugerencia"
                    (click)="orderService.dismissMiniTrayTip()">
              ×
            </button>
          </div>
        </div>
      }
    </section>
  `
})
export class BoxVisualizerComponent {
  readonly orderService = inject(OrderService);
}
