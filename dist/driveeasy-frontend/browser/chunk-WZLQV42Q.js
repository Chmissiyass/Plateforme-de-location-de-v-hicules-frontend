import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableModule
} from "./chunk-S5ARP26B.js";
import {
  MatPaginator,
  MatPaginatorModule
} from "./chunk-PB3OKXEK.js";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-RDPWEFNL.js";
import {
  LocationService
} from "./chunk-WSK5FKR6.js";
import {
  MatOption,
  MatSelect,
  MatSelectModule
} from "./chunk-4BXOKWWG.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MatFormField,
  MatFormFieldModule,
  MatInput,
  MatInputModule,
  MatLabel,
  MatPrefix,
  MatSuffix,
  NgControlStatus,
  NgModel
} from "./chunk-77HKTNQ3.js";
import {
  NotificationService
} from "./chunk-4O72U7KW.js";
import "./chunk-O2XZWFHP.js";
import {
  CommonModule,
  DatePipe,
  DecimalPipe,
  MatButton,
  MatButtonModule,
  MatIcon,
  MatIconButton,
  MatIconModule,
  NgClass,
  RouterLink,
  RouterModule
} from "./chunk-PE4WWOL6.js";
import {
  Component,
  computed,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-FRSAQ5AN.js";

// src/app/features/locations/location-list/location-list.component.ts
var _c0 = () => [5, 10, 25];
var _c1 = (a0) => ["/clients", a0];
var _c2 = (a0) => ["/locations", a0, "retour"];
function LocationListComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 35);
    \u0275\u0275listener("click", function LocationListComponent_Conditional_23_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.searchQuery = "";
      return \u0275\u0275resetView(ctx_r1.applyFilters());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
}
function LocationListComponent_th_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 36);
    \u0275\u0275text(1, "R\xE9f");
    \u0275\u0275elementEnd();
  }
}
function LocationListComponent_td_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 37)(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const l_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#LOC-", l_r3.id);
  }
}
function LocationListComponent_th_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 36);
    \u0275\u0275text(1, "Client");
    \u0275\u0275elementEnd();
  }
}
function LocationListComponent_td_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 37)(1, "a", 38);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 39);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const l_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(4, _c1, l_r4.clientId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", l_r4.client?.prenom, " ", l_r4.client?.nom, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("CIN : ", l_r4.client?.cin);
  }
}
function LocationListComponent_th_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 36);
    \u0275\u0275text(1, "V\xE9hicule");
    \u0275\u0275elementEnd();
  }
}
function LocationListComponent_td_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 37)(1, "div", 40);
    \u0275\u0275element(2, "img", 41);
    \u0275\u0275elementStart(3, "div", 42)(4, "span", 43);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 44);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const l_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("src", l_r5.vehicule?.imageUrl)("alt", l_r5.vehicule?.marque);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", l_r5.vehicule?.marque, " ", l_r5.vehicule?.modele);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(l_r5.vehicule?.immatriculation);
  }
}
function LocationListComponent_th_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 36);
    \u0275\u0275text(1, "P\xE9riode de location");
    \u0275\u0275elementEnd();
  }
}
function LocationListComponent_td_54_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 47);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Retour effectif : ", \u0275\u0275pipeBind2(2, 1, l_r6.dateRetourEffectif, "dd/MM/yyyy"));
  }
}
function LocationListComponent_td_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 37)(1, "div", 45)(2, "span", 46);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "date");
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, LocationListComponent_td_54_Conditional_6_Template, 3, 4, "span", 47);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const l_r6 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(4, 3, l_r6.dateDebut, "dd/MM/yyyy"), " \u2192 ", \u0275\u0275pipeBind2(5, 6, l_r6.dateFinPrevue, "dd/MM/yyyy"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(l_r6.dateRetourEffectif ? 6 : -1);
  }
}
function LocationListComponent_th_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 36);
    \u0275\u0275text(1, "Statut");
    \u0275\u0275elementEnd();
  }
}
function LocationListComponent_td_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 37)(1, "span", 48);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const l_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", "status-" + l_r7.statut.toLowerCase().replace("_", "-"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", l_r7.statut, " ");
  }
}
function LocationListComponent_th_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 36);
    \u0275\u0275text(1, "Facturation");
    \u0275\u0275elementEnd();
  }
}
function LocationListComponent_td_60_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 51);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", l_r8.penalite, " DT p\xE9nalit\xE9");
  }
}
function LocationListComponent_td_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 37)(1, "div", 49)(2, "span", 50);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, LocationListComponent_td_60_Conditional_5_Template, 2, 1, "span", 51);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const l_r8 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(4, 2, l_r8.montantTotal, "1.2-2"), " DT");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(l_r8.penalite > 0 ? 5 : -1);
  }
}
function LocationListComponent_th_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 52);
    \u0275\u0275text(1, "Actions");
    \u0275\u0275elementEnd();
  }
}
function LocationListComponent_td_63_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 57);
    \u0275\u0275listener("click", function LocationListComponent_td_63_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const l_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.startRental(l_r10));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "play_arrow");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " D\xE9part ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 58);
    \u0275\u0275listener("click", function LocationListComponent_td_63_Conditional_2_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r9);
      const l_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelRental(l_r10));
    });
    \u0275\u0275elementStart(5, "mat-icon");
    \u0275\u0275text(6, "cancel");
    \u0275\u0275elementEnd()();
  }
}
function LocationListComponent_td_63_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 55)(1, "mat-icon");
    \u0275\u0275text(2, "assignment_turned_in");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Retour ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(1, _c2, l_r10.id));
  }
}
function LocationListComponent_td_63_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 56)(1, "mat-icon");
    \u0275\u0275text(2, "receipt");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Re\xE7u ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(1, _c2, l_r10.id));
  }
}
function LocationListComponent_td_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 53)(1, "div", 54);
    \u0275\u0275conditionalCreate(2, LocationListComponent_td_63_Conditional_2_Template, 7, 0);
    \u0275\u0275conditionalCreate(3, LocationListComponent_td_63_Conditional_3_Template, 4, 3, "a", 55);
    \u0275\u0275conditionalCreate(4, LocationListComponent_td_63_Conditional_4_Template, 4, 3, "a", 56);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const l_r10 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275conditional(l_r10.statut === "RESERVEE" ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(l_r10.statut === "EN_COURS" ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(l_r10.statut === "TERMINEE" ? 4 : -1);
  }
}
function LocationListComponent_tr_64_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 59);
  }
}
function LocationListComponent_tr_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 60);
  }
}
var LocationListComponent = class _LocationListComponent {
  locationService = inject(LocationService);
  notify = inject(NotificationService);
  allLocations = this.locationService.enrichedLocations;
  displayedColumns = ["id", "client", "vehicule", "periode", "statut", "montant", "actions"];
  searchQuery = "";
  selectedStatus = "";
  pageSize = 5;
  pageIndex = 0;
  filteredLocations = computed(
    () => {
      let list = this.allLocations();
      if (this.searchQuery.trim()) {
        const q = this.searchQuery.toLowerCase().trim();
        list = list.filter((l) => l.client?.nom.toLowerCase().includes(q) || l.client?.prenom.toLowerCase().includes(q) || l.client?.cin.toLowerCase().includes(q) || l.vehicule?.marque.toLowerCase().includes(q) || l.vehicule?.modele.toLowerCase().includes(q) || l.vehicule?.immatriculation.toLowerCase().includes(q));
      }
      if (this.selectedStatus) {
        list = list.filter((l) => l.statut === this.selectedStatus);
      }
      return list;
    },
    ...ngDevMode ? [{ debugName: "filteredLocations" }] : (
      /* istanbul ignore next */
      []
    )
  );
  paginatedLocations = computed(
    () => {
      const list = this.filteredLocations();
      const start = this.pageIndex * this.pageSize;
      return list.slice(start, start + this.pageSize);
    },
    ...ngDevMode ? [{ debugName: "paginatedLocations" }] : (
      /* istanbul ignore next */
      []
    )
  );
  applyFilters() {
    this.pageIndex = 0;
  }
  onPageChange(e) {
    this.pageSize = e.pageSize;
    this.pageIndex = e.pageIndex;
  }
  startRental(l) {
    if (confirm(`Confirmez-vous le d\xE9part du v\xE9hicule pour la r\xE9servation #LOC-${l.id} ? Le statut passera \xE0 EN_COURS et le v\xE9hicule \xE0 LOUE.`)) {
      this.locationService.startRental(l.id).subscribe({
        next: () => {
          this.notify.success(`Location #LOC-${l.id} d\xE9marr\xE9e avec succ\xE8s. Cl\xE9s remises au client.`);
        },
        error: (err) => {
          this.notify.error(err.message || "Erreur lors du d\xE9marrage de la location.");
        }
      });
    }
  }
  cancelRental(l) {
    if (confirm(`Voulez-vous vraiment annuler la r\xE9servation #LOC-${l.id} ?`)) {
      this.locationService.cancelRental(l.id).subscribe({
        next: () => {
          this.notify.success(`R\xE9servation #LOC-${l.id} annul\xE9e.`);
        },
        error: (err) => {
          this.notify.error(err.message || "Erreur lors de l\u2019annulation.");
        }
      });
    }
  }
  static \u0275fac = function LocationListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LocationListComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LocationListComponent, selectors: [["app-location-list"]], decls: 67, vars: 11, consts: [[1, "page-container"], [1, "page-header"], [1, "header-titles"], [1, "header-actions"], ["mat-flat-button", "", "color", "primary", "routerLink", "/locations/new"], [1, "locations-table-card"], [1, "table-toolbar"], [1, "filter-group"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "search-input"], ["matPrefix", ""], ["matInput", "", "placeholder", "Ex: Amine, Peugeot, 215...", 3, "ngModelChange", "ngModel"], ["matSuffix", "", "mat-icon-button", ""], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "status-select"], [3, "ngModelChange", "ngModel"], ["value", ""], ["value", "RESERVEE"], ["value", "EN_COURS"], ["value", "TERMINEE"], ["value", "ANNULEE"], [1, "text-muted", 2, "font-size", "0.85rem"], ["mat-table", "", 1, "locations-table", 3, "dataSource"], ["matColumnDef", "id"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "client"], ["matColumnDef", "vehicule"], ["matColumnDef", "periode"], ["matColumnDef", "statut"], ["matColumnDef", "montant"], ["matColumnDef", "actions"], ["mat-header-cell", "", "style", "text-align: right;", 4, "matHeaderCellDef"], ["mat-cell", "", "style", "text-align: right;", 4, "matCellDef"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["aria-label", "S\xE9lectionner la page", 3, "page", "length", "pageSize", "pageSizeOptions"], ["matSuffix", "", "mat-icon-button", "", 3, "click"], ["mat-header-cell", ""], ["mat-cell", ""], [2, "text-decoration", "none", "color", "inherit", "font-weight", "700", 3, "routerLink"], [1, "text-muted", 2, "font-size", "0.75rem"], [1, "vehicle-cell"], [3, "src", "alt"], [1, "veh-text"], [1, "name"], [1, "plate"], [1, "dates-cell"], [1, "main-period"], [1, "actual-return"], [1, "status-badge", 3, "ngClass"], [1, "amount-cell"], [1, "total"], [1, "penalty"], ["mat-header-cell", "", 2, "text-align", "right"], ["mat-cell", "", 2, "text-align", "right"], [1, "action-buttons-cell"], ["mat-flat-button", "", "color", "accent", "matTooltip", "Enregistrer le retour, le kilom\xE9trage et calculer les p\xE9nalit\xE9s", 3, "routerLink"], ["mat-stroked-button", "", "matTooltip", "Imprimer ou consulter le re\xE7u officiel", 3, "routerLink"], ["mat-stroked-button", "", "color", "primary", "matTooltip", "Enregistrer le d\xE9part et remettre les cl\xE9s (statut EN_COURS)", 3, "click"], ["mat-icon-button", "", "color", "warn", "matTooltip", "Annuler cette r\xE9servation", 3, "click"], ["mat-header-row", ""], ["mat-row", ""]], template: function LocationListComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h1")(4, "mat-icon");
      \u0275\u0275text(5, "event_note");
      \u0275\u0275elementEnd();
      \u0275\u0275text(6, " Gestion des Locations ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p");
      \u0275\u0275text(8, "Suivi en direct du cycle de vie des contrats de location (R\xE9servation \u2192 D\xE9part \u2192 Retour)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 3)(10, "a", 4)(11, "mat-icon");
      \u0275\u0275text(12, "add");
      \u0275\u0275elementEnd();
      \u0275\u0275text(13, " Nouvelle r\xE9servation ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(14, "div", 5)(15, "div", 6)(16, "div", 7)(17, "mat-form-field", 8)(18, "mat-label");
      \u0275\u0275text(19, "Recherche par client ou v\xE9hicule");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "mat-icon", 9);
      \u0275\u0275text(21, "search");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "input", 10);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function LocationListComponent_Template_input_ngModelChange_22_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.searchQuery, $event) || (ctx.searchQuery = $event);
        return $event;
      });
      \u0275\u0275listener("ngModelChange", function LocationListComponent_Template_input_ngModelChange_22_listener() {
        return ctx.applyFilters();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(23, LocationListComponent_Conditional_23_Template, 3, 0, "button", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "mat-form-field", 12)(25, "mat-label");
      \u0275\u0275text(26, "Filtrer par statut");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "mat-select", 13);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function LocationListComponent_Template_mat_select_ngModelChange_27_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.selectedStatus, $event) || (ctx.selectedStatus = $event);
        return $event;
      });
      \u0275\u0275listener("ngModelChange", function LocationListComponent_Template_mat_select_ngModelChange_27_listener() {
        return ctx.applyFilters();
      });
      \u0275\u0275elementStart(28, "mat-option", 14);
      \u0275\u0275text(29, "Tous les statuts");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "mat-option", 15);
      \u0275\u0275text(31, "R\xE9serv\xE9e");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "mat-option", 16);
      \u0275\u0275text(33, "En cours");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "mat-option", 17);
      \u0275\u0275text(35, "Termin\xE9e");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "mat-option", 18);
      \u0275\u0275text(37, "Annul\xE9e");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(38, "div", 19);
      \u0275\u0275text(39, " Total : ");
      \u0275\u0275elementStart(40, "strong");
      \u0275\u0275text(41);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(42, "table", 20);
      \u0275\u0275elementContainerStart(43, 21);
      \u0275\u0275template(44, LocationListComponent_th_44_Template, 2, 0, "th", 22)(45, LocationListComponent_td_45_Template, 3, 1, "td", 23);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(46, 24);
      \u0275\u0275template(47, LocationListComponent_th_47_Template, 2, 0, "th", 22)(48, LocationListComponent_td_48_Template, 5, 6, "td", 23);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(49, 25);
      \u0275\u0275template(50, LocationListComponent_th_50_Template, 2, 0, "th", 22)(51, LocationListComponent_td_51_Template, 8, 5, "td", 23);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(52, 26);
      \u0275\u0275template(53, LocationListComponent_th_53_Template, 2, 0, "th", 22)(54, LocationListComponent_td_54_Template, 7, 9, "td", 23);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(55, 27);
      \u0275\u0275template(56, LocationListComponent_th_56_Template, 2, 0, "th", 22)(57, LocationListComponent_td_57_Template, 3, 2, "td", 23);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(58, 28);
      \u0275\u0275template(59, LocationListComponent_th_59_Template, 2, 0, "th", 22)(60, LocationListComponent_td_60_Template, 6, 5, "td", 23);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(61, 29);
      \u0275\u0275template(62, LocationListComponent_th_62_Template, 2, 0, "th", 30)(63, LocationListComponent_td_63_Template, 5, 3, "td", 31);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275template(64, LocationListComponent_tr_64_Template, 1, 0, "tr", 32)(65, LocationListComponent_tr_65_Template, 1, 0, "tr", 33);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(66, "mat-paginator", 34);
      \u0275\u0275listener("page", function LocationListComponent_Template_mat_paginator_page_66_listener($event) {
        return ctx.onPageChange($event);
      });
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(22);
      \u0275\u0275twoWayProperty("ngModel", ctx.searchQuery);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.searchQuery ? 23 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.selectedStatus);
      \u0275\u0275control();
      \u0275\u0275advance(14);
      \u0275\u0275textInterpolate1("", ctx.filteredLocations().length, " location(s)");
      \u0275\u0275advance();
      \u0275\u0275property("dataSource", ctx.paginatedLocations());
      \u0275\u0275advance(22);
      \u0275\u0275property("matHeaderRowDef", ctx.displayedColumns);
      \u0275\u0275advance();
      \u0275\u0275property("matRowDefColumns", ctx.displayedColumns);
      \u0275\u0275advance();
      \u0275\u0275property("length", ctx.filteredLocations().length)("pageSize", ctx.pageSize)("pageSizeOptions", \u0275\u0275pureFunction0(10, _c0));
    }
  }, dependencies: [CommonModule, NgClass, RouterModule, RouterLink, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, MatTableModule, MatTable, MatHeaderCellDef, MatHeaderRowDef, MatColumnDef, MatCellDef, MatRowDef, MatHeaderCell, MatCell, MatHeaderRow, MatRow, MatPaginatorModule, MatPaginator, MatFormFieldModule, MatFormField, MatLabel, MatPrefix, MatSuffix, MatInputModule, MatInput, MatSelectModule, MatSelect, MatOption, MatButtonModule, MatButton, MatIconButton, MatIconModule, MatIcon, MatTooltipModule, MatTooltip, DecimalPipe, DatePipe], styles: ["\n.locations-table-card[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  border-radius: var(--%NS%radius-lg);\n  border: 1px solid var(--%NS%border-color);\n  box-shadow: var(--%NS%shadow-sm);\n  overflow: hidden;\n}\n.table-toolbar[_ngcontent-%COMP%] {\n  padding: 16px 20px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 16px;\n  border-bottom: 1px solid var(--%NS%border-color);\n}\n.table-toolbar[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  align-items: center;\n  flex-wrap: wrap;\n}\n.table-toolbar[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%] {\n  width: 280px;\n}\n.table-toolbar[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%]   .status-select[_ngcontent-%COMP%] {\n  width: 180px;\n}\n.locations-table[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.locations-table[_ngcontent-%COMP%]   th.mat-header-cell[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--%NS%text-muted);\n  font-size: 0.76rem;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  background: var(--%NS%bg-main);\n  padding: 14px 16px;\n}\n.locations-table[_ngcontent-%COMP%]   td.mat-cell[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n  font-size: 0.88rem;\n  color: var(--%NS%text-secondary);\n  border-bottom: 1px solid #f3f4f6;\n}\n.locations-table[_ngcontent-%COMP%]   tr.mat-row[_ngcontent-%COMP%]:hover {\n  background-color: var(--%NS%bg-main);\n}\n.vehicle-cell[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.vehicle-cell[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 36px;\n  object-fit: cover;\n  border-radius: 4px;\n}\n.vehicle-cell[_ngcontent-%COMP%]   .veh-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.vehicle-cell[_ngcontent-%COMP%]   .veh-text[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 0.88rem;\n  color: var(--%NS%text-main);\n}\n.vehicle-cell[_ngcontent-%COMP%]   .veh-text[_ngcontent-%COMP%]   .plate[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: var(--%NS%text-muted);\n  font-family: monospace;\n}\n.dates-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.dates-cell[_ngcontent-%COMP%]   .main-period[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 0.85rem;\n}\n.dates-cell[_ngcontent-%COMP%]   .actual-return[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: var(--%NS%text-muted);\n}\n.amount-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  font-variant-numeric: tabular-nums;\n}\n.amount-cell[_ngcontent-%COMP%]   .total[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--%NS%text-main);\n  font-size: 0.92rem;\n}\n.amount-cell[_ngcontent-%COMP%]   .penalty[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: var(--%NS%danger-color);\n  font-weight: 600;\n}\n.action-buttons-cell[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n  justify-content: flex-end;\n}\n/*# sourceMappingURL=location-list.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LocationListComponent, [{
    type: Component,
    args: [{ selector: "app-location-list", standalone: true, imports: [
      CommonModule,
      RouterModule,
      FormsModule,
      MatTableModule,
      MatPaginatorModule,
      MatFormFieldModule,
      MatInputModule,
      MatSelectModule,
      MatButtonModule,
      MatIconModule,
      MatTooltipModule
    ], template: `<div class="page-container">
  <!-- Page Header -->
  <div class="page-header">
    <div class="header-titles">
      <h1>
        <mat-icon>event_note</mat-icon>
        Gestion des Locations
      </h1>
      <p>Suivi en direct du cycle de vie des contrats de location (R\xE9servation \u2192 D\xE9part \u2192 Retour)</p>
    </div>
    <div class="header-actions">
      <a mat-flat-button color="primary" routerLink="/locations/new">
        <mat-icon>add</mat-icon>
        Nouvelle r\xE9servation
      </a>
    </div>
  </div>

  <!-- Table Card -->
  <div class="locations-table-card">
    <!-- Toolbar Filters -->
    <div class="table-toolbar">
      <div class="filter-group">
        <mat-form-field appearance="outline" class="search-input" subscriptSizing="dynamic">
          <mat-label>Recherche par client ou v\xE9hicule</mat-label>
          <mat-icon matPrefix>search</mat-icon>
          <input matInput [(ngModel)]="searchQuery" (ngModelChange)="applyFilters()" placeholder="Ex: Amine, Peugeot, 215..." />
          @if (searchQuery) {
            <button matSuffix mat-icon-button (click)="searchQuery = ''; applyFilters()">
              <mat-icon>close</mat-icon>
            </button>
          }
        </mat-form-field>

        <mat-form-field appearance="outline" class="status-select" subscriptSizing="dynamic">
          <mat-label>Filtrer par statut</mat-label>
          <mat-select [(ngModel)]="selectedStatus" (ngModelChange)="applyFilters()">
            <mat-option value="">Tous les statuts</mat-option>
            <mat-option value="RESERVEE">R\xE9serv\xE9e</mat-option>
            <mat-option value="EN_COURS">En cours</mat-option>
            <mat-option value="TERMINEE">Termin\xE9e</mat-option>
            <mat-option value="ANNULEE">Annul\xE9e</mat-option>
          </mat-select>
        </mat-form-field>
      </div>

      <div class="text-muted" style="font-size: 0.85rem;">
        Total : <strong>{{ filteredLocations().length }} location(s)</strong>
      </div>
    </div>

    <!-- Table -->
    <table mat-table [dataSource]="paginatedLocations()" class="locations-table">
      <!-- R\xE9f Column -->
      <ng-container matColumnDef="id">
        <th mat-header-cell *matHeaderCellDef>R\xE9f</th>
        <td mat-cell *matCellDef="let l">
          <strong>#LOC-{{ l.id }}</strong>
        </td>
      </ng-container>

      <!-- Client Column -->
      <ng-container matColumnDef="client">
        <th mat-header-cell *matHeaderCellDef>Client</th>
        <td mat-cell *matCellDef="let l">
          <a [routerLink]="['/clients', l.clientId]" style="text-decoration: none; color: inherit; font-weight: 700;">
            {{ l.client?.prenom }} {{ l.client?.nom }}
          </a>
          <div class="text-muted" style="font-size: 0.75rem;">CIN : {{ l.client?.cin }}</div>
        </td>
      </ng-container>

      <!-- V\xE9hicule Column -->
      <ng-container matColumnDef="vehicule">
        <th mat-header-cell *matHeaderCellDef>V\xE9hicule</th>
        <td mat-cell *matCellDef="let l">
          <div class="vehicle-cell">
            <img [src]="l.vehicule?.imageUrl" [alt]="l.vehicule?.marque" />
            <div class="veh-text">
              <span class="name">{{ l.vehicule?.marque }} {{ l.vehicule?.modele }}</span>
              <span class="plate">{{ l.vehicule?.immatriculation }}</span>
            </div>
          </div>
        </td>
      </ng-container>

      <!-- P\xE9riode Column -->
      <ng-container matColumnDef="periode">
        <th mat-header-cell *matHeaderCellDef>P\xE9riode de location</th>
        <td mat-cell *matCellDef="let l">
          <div class="dates-cell">
            <span class="main-period">
              {{ l.dateDebut | date:'dd/MM/yyyy' }} \u2192 {{ l.dateFinPrevue | date:'dd/MM/yyyy' }}
            </span>
            @if (l.dateRetourEffectif) {
              <span class="actual-return">Retour effectif : {{ l.dateRetourEffectif | date:'dd/MM/yyyy' }}</span>
            }
          </div>
        </td>
      </ng-container>

      <!-- Statut Column -->
      <ng-container matColumnDef="statut">
        <th mat-header-cell *matHeaderCellDef>Statut</th>
        <td mat-cell *matCellDef="let l">
          <span class="status-badge" [ngClass]="'status-' + l.statut.toLowerCase().replace('_', '-')">
            {{ l.statut }}
          </span>
        </td>
      </ng-container>

      <!-- Montant Column -->
      <ng-container matColumnDef="montant">
        <th mat-header-cell *matHeaderCellDef>Facturation</th>
        <td mat-cell *matCellDef="let l">
          <div class="amount-cell">
            <span class="total">{{ l.montantTotal | number:'1.2-2' }} DT</span>
            @if (l.penalite > 0) {
              <span class="penalty">+{{ l.penalite }} DT p\xE9nalit\xE9</span>
            }
          </div>
        </td>
      </ng-container>

      <!-- Actions Column -->
      <ng-container matColumnDef="actions">
        <th mat-header-cell *matHeaderCellDef style="text-align: right;">Actions</th>
        <td mat-cell *matCellDef="let l" style="text-align: right;">
          <div class="action-buttons-cell">
            <!-- Action 1: D\xE9part si RESERVEE -->
            @if (l.statut === 'RESERVEE') {
              <button mat-stroked-button color="primary" (click)="startRental(l)" matTooltip="Enregistrer le d\xE9part et remettre les cl\xE9s (statut EN_COURS)">
                <mat-icon>play_arrow</mat-icon>
                D\xE9part
              </button>
              <button mat-icon-button color="warn" (click)="cancelRental(l)" matTooltip="Annuler cette r\xE9servation">
                <mat-icon>cancel</mat-icon>
              </button>
            }

            <!-- Action 2: Retour si EN_COURS -->
            @if (l.statut === 'EN_COURS') {
              <a mat-flat-button color="accent" [routerLink]="['/locations', l.id, 'retour']" matTooltip="Enregistrer le retour, le kilom\xE9trage et calculer les p\xE9nalit\xE9s">
                <mat-icon>assignment_turned_in</mat-icon>
                Retour
              </a>
            }

            <!-- Action 3: Voir Re\xE7u si TERMINEE -->
            @if (l.statut === 'TERMINEE') {
              <a mat-stroked-button [routerLink]="['/locations', l.id, 'retour']" matTooltip="Imprimer ou consulter le re\xE7u officiel">
                <mat-icon>receipt</mat-icon>
                Re\xE7u
              </a>
            }
          </div>
        </td>
      </ng-container>

      <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
      <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
    </table>

    <!-- Paginator -->
    <mat-paginator
      [length]="filteredLocations().length"
      [pageSize]="pageSize"
      [pageSizeOptions]="[5, 10, 25]"
      (page)="onPageChange($event)"
      aria-label="S\xE9lectionner la page">
    </mat-paginator>
  </div>
</div>
`, styles: ["/* src/app/features/locations/location-list/location-list.component.scss */\n.locations-table-card {\n  background: var(--bg-card);\n  border-radius: var(--radius-lg);\n  border: 1px solid var(--border-color);\n  box-shadow: var(--shadow-sm);\n  overflow: hidden;\n}\n.table-toolbar {\n  padding: 16px 20px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 16px;\n  border-bottom: 1px solid var(--border-color);\n}\n.table-toolbar .filter-group {\n  display: flex;\n  gap: 16px;\n  align-items: center;\n  flex-wrap: wrap;\n}\n.table-toolbar .filter-group .search-input {\n  width: 280px;\n}\n.table-toolbar .filter-group .status-select {\n  width: 180px;\n}\n.locations-table {\n  width: 100%;\n}\n.locations-table th.mat-header-cell {\n  font-weight: 600;\n  color: var(--text-muted);\n  font-size: 0.76rem;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  background: var(--bg-main);\n  padding: 14px 16px;\n}\n.locations-table td.mat-cell {\n  padding: 14px 16px;\n  font-size: 0.88rem;\n  color: var(--text-secondary);\n  border-bottom: 1px solid #f3f4f6;\n}\n.locations-table tr.mat-row:hover {\n  background-color: var(--bg-main);\n}\n.vehicle-cell {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.vehicle-cell img {\n  width: 48px;\n  height: 36px;\n  object-fit: cover;\n  border-radius: 4px;\n}\n.vehicle-cell .veh-text {\n  display: flex;\n  flex-direction: column;\n}\n.vehicle-cell .veh-text .name {\n  font-weight: 600;\n  font-size: 0.88rem;\n  color: var(--text-main);\n}\n.vehicle-cell .veh-text .plate {\n  font-size: 0.75rem;\n  color: var(--text-muted);\n  font-family: monospace;\n}\n.dates-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.dates-cell .main-period {\n  font-weight: 600;\n  font-size: 0.85rem;\n}\n.dates-cell .actual-return {\n  font-size: 0.75rem;\n  color: var(--text-muted);\n}\n.amount-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  font-variant-numeric: tabular-nums;\n}\n.amount-cell .total {\n  font-weight: 700;\n  color: var(--text-main);\n  font-size: 0.92rem;\n}\n.amount-cell .penalty {\n  font-size: 0.75rem;\n  color: var(--danger-color);\n  font-weight: 600;\n}\n.action-buttons-cell {\n  display: flex;\n  gap: 6px;\n  justify-content: flex-end;\n}\n/*# sourceMappingURL=location-list.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LocationListComponent, { className: "LocationListComponent", filePath: "src/app/features/locations/location-list/location-list.component.ts", lineNumber: 36 });
})();
export {
  LocationListComponent
};
//# debugId=7c7f57d3-b1d9-5cce-814d-fba91720b7f2
//# sourceMappingURL=chunk-WZLQV42Q.js.map
