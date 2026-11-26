import {
  ClientFormDialogComponent,
  MatDialog,
  MatDialogModule
} from "./chunk-EYUR6SC2.js";
import {
  ClientService
} from "./chunk-HOFJNLMJ.js";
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
import "./chunk-4BXOKWWG.js";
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

// src/app/features/clients/client-list/client-list.component.ts
var _c0 = () => [5, 10, 20];
var _c1 = (a0) => ["/clients", a0];
function ClientListComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275listener("click", function ClientListComponent_Conditional_22_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.searchQuery = "";
      return \u0275\u0275resetView(ctx_r1.applySearch());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
}
function ClientListComponent_th_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 27);
    \u0275\u0275text(1, "Client");
    \u0275\u0275elementEnd();
  }
}
function ClientListComponent_td_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 28)(1, "div", 29)(2, "div", 30);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 31)(5, "span", 32);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 33);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const c_r3 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", c_r3.prenom[0], "", c_r3.nom[0], " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", c_r3.prenom, " ", c_r3.nom);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("CIN : ", c_r3.cin);
  }
}
function ClientListComponent_th_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 27);
    \u0275\u0275text(1, "Contact");
    \u0275\u0275elementEnd();
  }
}
function ClientListComponent_td_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 28)(1, "div");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 34);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r4.email);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r4.telephone);
  }
}
function ClientListComponent_th_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 27);
    \u0275\u0275text(1, "Permis de conduire");
    \u0275\u0275elementEnd();
  }
}
function ClientListComponent_td_36_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37)(1, "mat-icon", 39);
    \u0275\u0275text(2, "warning");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" EXPIR\xC9 (", c_r5.dateExpirationPermis, ") ");
  }
}
function ClientListComponent_td_36_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 38)(1, "mat-icon", 39);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Expire le ", c_r5.dateExpirationPermis, " ");
  }
}
function ClientListComponent_td_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 28)(1, "div", 35)(2, "span", 36);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, ClientListComponent_td_36_Conditional_4_Template, 4, 1, "div", 37)(5, ClientListComponent_td_36_Conditional_5_Template, 4, 1, "span", 38);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(c_r5.numeroPermis);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isLicenseExpired(c_r5.dateExpirationPermis) ? 4 : 5);
  }
}
function ClientListComponent_th_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 27);
    \u0275\u0275text(1, "Cat\xE9gorie Fid\xE9lit\xE9");
    \u0275\u0275elementEnd();
  }
}
function ClientListComponent_td_39_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 39);
    \u0275\u0275text(1, "workspace_premium");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2, " VIP (-10%) ");
  }
}
function ClientListComponent_td_39_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 39);
    \u0275\u0275text(1, "loyalty");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2, " Fid\xE8le (-5%) ");
  }
}
function ClientListComponent_td_39_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Standard ");
  }
}
function ClientListComponent_td_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 28)(1, "span", 40);
    \u0275\u0275conditionalCreate(2, ClientListComponent_td_39_Conditional_2_Template, 3, 0)(3, ClientListComponent_td_39_Conditional_3_Template, 3, 0)(4, ClientListComponent_td_39_Conditional_4_Template, 1, 0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", "cat-" + c_r6.categorieClient.toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r6.categorieClient === "VIP" ? 2 : c_r6.categorieClient === "FIDELE" ? 3 : 4);
  }
}
function ClientListComponent_th_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 27);
    \u0275\u0275text(1, "Inscrit le");
    \u0275\u0275elementEnd();
  }
}
function ClientListComponent_td_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 28);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, c_r7.dateInscription, "dd/MM/yyyy"), " ");
  }
}
function ClientListComponent_th_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 41);
    \u0275\u0275text(1, "Actions");
    \u0275\u0275elementEnd();
  }
}
function ClientListComponent_td_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 42)(1, "a", 43)(2, "mat-icon");
    \u0275\u0275text(3, "visibility");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "button", 44);
    \u0275\u0275listener("click", function ClientListComponent_td_45_Template_button_click_4_listener() {
      const c_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openClientForm(c_r9));
    });
    \u0275\u0275elementStart(5, "mat-icon");
    \u0275\u0275text(6, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 45);
    \u0275\u0275listener("click", function ClientListComponent_td_45_Template_button_click_7_listener() {
      const c_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.deleteClient(c_r9));
    });
    \u0275\u0275elementStart(8, "mat-icon");
    \u0275\u0275text(9, "delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const c_r9 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(1, _c1, c_r9.id));
  }
}
function ClientListComponent_tr_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 46);
  }
}
function ClientListComponent_tr_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 47);
  }
}
var ClientListComponent = class _ClientListComponent {
  clientService = inject(ClientService);
  notify = inject(NotificationService);
  dialog = inject(MatDialog);
  allClients = this.clientService.clients;
  displayedColumns = ["client", "contact", "permis", "categorie", "inscription", "actions"];
  searchQuery = "";
  pageSize = 5;
  pageIndex = 0;
  filteredClients = computed(
    () => {
      let list = this.allClients();
      if (this.searchQuery.trim()) {
        const q = this.searchQuery.toLowerCase().trim();
        list = list.filter((c) => c.nom.toLowerCase().includes(q) || c.prenom.toLowerCase().includes(q) || c.cin.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.numeroPermis.toLowerCase().includes(q));
      }
      return list;
    },
    ...ngDevMode ? [{ debugName: "filteredClients" }] : (
      /* istanbul ignore next */
      []
    )
  );
  paginatedClients = computed(
    () => {
      const list = this.filteredClients();
      const start = this.pageIndex * this.pageSize;
      return list.slice(start, start + this.pageSize);
    },
    ...ngDevMode ? [{ debugName: "paginatedClients" }] : (
      /* istanbul ignore next */
      []
    )
  );
  applySearch() {
    this.pageIndex = 0;
  }
  onPageChange(e) {
    this.pageSize = e.pageSize;
    this.pageIndex = e.pageIndex;
  }
  isLicenseExpired(dateStr) {
    const expiry = new Date(dateStr).getTime();
    return expiry < Date.now();
  }
  openClientForm(client) {
    const ref = this.dialog.open(ClientFormDialogComponent, {
      width: "600px",
      data: { client }
    });
    ref.afterClosed().subscribe((saved) => {
      if (saved) {
        this.pageIndex = 0;
      }
    });
  }
  deleteClient(c) {
    if (confirm(`Confirmez-vous la suppression du client ${c.prenom} ${c.nom} (${c.cin}) ?`)) {
      this.clientService.deleteClient(c.id).subscribe({
        next: () => {
          this.notify.success("Client supprim\xE9 avec succ\xE8s.");
        },
        error: (err) => {
          this.notify.error(err.message || "Impossible de supprimer ce client.");
        }
      });
    }
  }
  static \u0275fac = function ClientListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ClientListComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ClientListComponent, selectors: [["app-client-list"]], decls: 49, vars: 10, consts: [[1, "page-container"], [1, "page-header"], [1, "header-titles"], [1, "header-actions"], ["mat-flat-button", "", "color", "primary", 3, "click"], [1, "clients-table-card"], [1, "table-toolbar"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "search-input"], ["matPrefix", ""], ["matInput", "", "placeholder", "Recherche rapide...", 3, "ngModelChange", "ngModel"], ["matSuffix", "", "mat-icon-button", ""], [1, "table-stats", "text-muted", 2, "font-size", "0.85rem"], ["mat-table", "", 1, "clients-table", 3, "dataSource"], ["matColumnDef", "client"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "contact"], ["matColumnDef", "permis"], ["matColumnDef", "categorie"], ["matColumnDef", "inscription"], ["matColumnDef", "actions"], ["mat-header-cell", "", "style", "text-align: right;", 4, "matHeaderCellDef"], ["mat-cell", "", "style", "text-align: right;", 4, "matCellDef"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["aria-label", "S\xE9lectionner la page", 3, "page", "length", "pageSize", "pageSizeOptions"], ["matSuffix", "", "mat-icon-button", "", 3, "click"], ["mat-header-cell", ""], ["mat-cell", ""], [1, "client-identity"], [1, "client-avatar"], [1, "client-name-details"], [1, "full-name"], [1, "cin-sub"], [1, "text-muted", 2, "font-size", "0.78rem"], [1, "license-info"], [1, "lic-num"], [1, "expired-banner"], [1, "lic-expiry", "valid"], [2, "font-size", "14px", "width", "14px", "height", "14px"], [1, "category-badge", 3, "ngClass"], ["mat-header-cell", "", 2, "text-align", "right"], ["mat-cell", "", 2, "text-align", "right"], ["mat-icon-button", "", "color", "primary", "matTooltip", "Voir la fiche d\xE9taill\xE9e et l'\xE9ligibilit\xE9", 3, "routerLink"], ["mat-icon-button", "", "matTooltip", "Modifier les informations", 3, "click"], ["mat-icon-button", "", "color", "warn", "matTooltip", "Supprimer le client", 3, "click"], ["mat-header-row", ""], ["mat-row", ""]], template: function ClientListComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h1")(4, "mat-icon");
      \u0275\u0275text(5, "people");
      \u0275\u0275elementEnd();
      \u0275\u0275text(6, " Gestion des Clients ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p");
      \u0275\u0275text(8, "R\xE9pertoire de la client\xE8le, suivi des permis de conduire et \xE9ligibilit\xE9");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 3)(10, "button", 4);
      \u0275\u0275listener("click", function ClientListComponent_Template_button_click_10_listener() {
        return ctx.openClientForm();
      });
      \u0275\u0275elementStart(11, "mat-icon");
      \u0275\u0275text(12, "person_add");
      \u0275\u0275elementEnd();
      \u0275\u0275text(13, " Nouveau client ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(14, "div", 5)(15, "div", 6)(16, "mat-form-field", 7)(17, "mat-label");
      \u0275\u0275text(18, "Rechercher par nom, CIN, e-mail ou permis");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "mat-icon", 8);
      \u0275\u0275text(20, "search");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "input", 9);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function ClientListComponent_Template_input_ngModelChange_21_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.searchQuery, $event) || (ctx.searchQuery = $event);
        return $event;
      });
      \u0275\u0275listener("ngModelChange", function ClientListComponent_Template_input_ngModelChange_21_listener() {
        return ctx.applySearch();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(22, ClientListComponent_Conditional_22_Template, 3, 0, "button", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "div", 11);
      \u0275\u0275text(24, " Total : ");
      \u0275\u0275elementStart(25, "strong");
      \u0275\u0275text(26);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(27, "table", 12);
      \u0275\u0275elementContainerStart(28, 13);
      \u0275\u0275template(29, ClientListComponent_th_29_Template, 2, 0, "th", 14)(30, ClientListComponent_td_30_Template, 9, 5, "td", 15);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(31, 16);
      \u0275\u0275template(32, ClientListComponent_th_32_Template, 2, 0, "th", 14)(33, ClientListComponent_td_33_Template, 5, 2, "td", 15);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(34, 17);
      \u0275\u0275template(35, ClientListComponent_th_35_Template, 2, 0, "th", 14)(36, ClientListComponent_td_36_Template, 6, 2, "td", 15);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(37, 18);
      \u0275\u0275template(38, ClientListComponent_th_38_Template, 2, 0, "th", 14)(39, ClientListComponent_td_39_Template, 5, 2, "td", 15);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(40, 19);
      \u0275\u0275template(41, ClientListComponent_th_41_Template, 2, 0, "th", 14)(42, ClientListComponent_td_42_Template, 3, 4, "td", 15);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(43, 20);
      \u0275\u0275template(44, ClientListComponent_th_44_Template, 2, 0, "th", 21)(45, ClientListComponent_td_45_Template, 10, 3, "td", 22);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275template(46, ClientListComponent_tr_46_Template, 1, 0, "tr", 23)(47, ClientListComponent_tr_47_Template, 1, 0, "tr", 24);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "mat-paginator", 25);
      \u0275\u0275listener("page", function ClientListComponent_Template_mat_paginator_page_48_listener($event) {
        return ctx.onPageChange($event);
      });
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(21);
      \u0275\u0275twoWayProperty("ngModel", ctx.searchQuery);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.searchQuery ? 22 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("", ctx.filteredClients().length, " client(s)");
      \u0275\u0275advance();
      \u0275\u0275property("dataSource", ctx.paginatedClients());
      \u0275\u0275advance(19);
      \u0275\u0275property("matHeaderRowDef", ctx.displayedColumns);
      \u0275\u0275advance();
      \u0275\u0275property("matRowDefColumns", ctx.displayedColumns);
      \u0275\u0275advance();
      \u0275\u0275property("length", ctx.filteredClients().length)("pageSize", ctx.pageSize)("pageSizeOptions", \u0275\u0275pureFunction0(9, _c0));
    }
  }, dependencies: [CommonModule, NgClass, RouterModule, RouterLink, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, MatTableModule, MatTable, MatHeaderCellDef, MatHeaderRowDef, MatColumnDef, MatCellDef, MatRowDef, MatHeaderCell, MatCell, MatHeaderRow, MatRow, MatPaginatorModule, MatPaginator, MatFormFieldModule, MatFormField, MatLabel, MatPrefix, MatSuffix, MatInputModule, MatInput, MatButtonModule, MatButton, MatIconButton, MatIconModule, MatIcon, MatTooltipModule, MatTooltip, MatDialogModule, DatePipe], styles: ["\n.clients-table-card[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  border-radius: var(--%NS%radius-lg);\n  border: 1px solid var(--%NS%border-color);\n  box-shadow: var(--%NS%shadow-sm);\n  overflow: hidden;\n}\n.table-toolbar[_ngcontent-%COMP%] {\n  padding: 16px 20px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 16px;\n  border-bottom: 1px solid var(--%NS%border-color);\n}\n.table-toolbar[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%] {\n  width: 320px;\n}\n.clients-table[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.clients-table[_ngcontent-%COMP%]   th.mat-header-cell[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--%NS%text-muted);\n  font-size: 0.76rem;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  background: var(--%NS%bg-main);\n  padding: 14px 16px;\n}\n.clients-table[_ngcontent-%COMP%]   td.mat-cell[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n  font-size: 0.88rem;\n  color: var(--%NS%text-secondary);\n  border-bottom: 1px solid #f3f4f6;\n}\n.clients-table[_ngcontent-%COMP%]   tr.mat-row[_ngcontent-%COMP%]:hover {\n  background-color: var(--%NS%bg-main);\n}\n.client-identity[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.client-identity[_ngcontent-%COMP%]   .client-avatar[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  background: var(--%NS%primary-light);\n  color: var(--%NS%primary-dark);\n  font-weight: 700;\n  font-size: 0.82rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: 1px solid #cce3d3;\n}\n.client-identity[_ngcontent-%COMP%]   .client-name-details[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.client-identity[_ngcontent-%COMP%]   .client-name-details[_ngcontent-%COMP%]   .full-name[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--%NS%text-main);\n}\n.client-identity[_ngcontent-%COMP%]   .client-name-details[_ngcontent-%COMP%]   .cin-sub[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: var(--%NS%text-muted);\n  font-family: monospace;\n}\n.license-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.license-info[_ngcontent-%COMP%]   .lic-num[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 0.82rem;\n  font-family: monospace;\n}\n.license-info[_ngcontent-%COMP%]   .lic-expiry[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.license-info[_ngcontent-%COMP%]   .lic-expiry.valid[_ngcontent-%COMP%] {\n  color: var(--%NS%success-color);\n}\n.license-info[_ngcontent-%COMP%]   .lic-expiry.expired[_ngcontent-%COMP%] {\n  color: var(--%NS%danger-color);\n  font-weight: 700;\n}\n.license-info[_ngcontent-%COMP%]   .lic-expiry.expiring-soon[_ngcontent-%COMP%] {\n  color: var(--%NS%warning-color);\n  font-weight: 600;\n}\n.expired-banner[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  background: var(--%NS%danger-light);\n  color: var(--%NS%danger-color);\n  padding: 2px 8px;\n  border-radius: 4px;\n  font-size: 0.72rem;\n  font-weight: 700;\n}\n/*# sourceMappingURL=client-list.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ClientListComponent, [{
    type: Component,
    args: [{ selector: "app-client-list", standalone: true, imports: [
      CommonModule,
      RouterModule,
      FormsModule,
      MatTableModule,
      MatPaginatorModule,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatIconModule,
      MatTooltipModule,
      MatDialogModule
    ], template: `<div class="page-container">
  <!-- Page Header -->
  <div class="page-header">
    <div class="header-titles">
      <h1>
        <mat-icon>people</mat-icon>
        Gestion des Clients
      </h1>
      <p>R\xE9pertoire de la client\xE8le, suivi des permis de conduire et \xE9ligibilit\xE9</p>
    </div>
    <div class="header-actions">
      <button mat-flat-button color="primary" (click)="openClientForm()">
        <mat-icon>person_add</mat-icon>
        Nouveau client
      </button>
    </div>
  </div>

  <!-- Table Card -->
  <div class="clients-table-card">
    <!-- Toolbar Search -->
    <div class="table-toolbar">
      <mat-form-field appearance="outline" class="search-input" subscriptSizing="dynamic">
        <mat-label>Rechercher par nom, CIN, e-mail ou permis</mat-label>
        <mat-icon matPrefix>search</mat-icon>
        <input matInput [(ngModel)]="searchQuery" (ngModelChange)="applySearch()" placeholder="Recherche rapide..." />
        @if (searchQuery) {
          <button matSuffix mat-icon-button (click)="searchQuery = ''; applySearch()">
            <mat-icon>close</mat-icon>
          </button>
        }
      </mat-form-field>

      <div class="table-stats text-muted" style="font-size: 0.85rem;">
        Total : <strong>{{ filteredClients().length }} client(s)</strong>
      </div>
    </div>

    <!-- Table -->
    <table mat-table [dataSource]="paginatedClients()" class="clients-table">
      <!-- Client Identity Column -->
      <ng-container matColumnDef="client">
        <th mat-header-cell *matHeaderCellDef>Client</th>
        <td mat-cell *matCellDef="let c">
          <div class="client-identity">
            <div class="client-avatar">
              {{ c.prenom[0] }}{{ c.nom[0] }}
            </div>
            <div class="client-name-details">
              <span class="full-name">{{ c.prenom }} {{ c.nom }}</span>
              <span class="cin-sub">CIN : {{ c.cin }}</span>
            </div>
          </div>
        </td>
      </ng-container>

      <!-- Contact Column -->
      <ng-container matColumnDef="contact">
        <th mat-header-cell *matHeaderCellDef>Contact</th>
        <td mat-cell *matCellDef="let c">
          <div>{{ c.email }}</div>
          <div class="text-muted" style="font-size: 0.78rem;">{{ c.telephone }}</div>
        </td>
      </ng-container>

      <!-- Permis & Validit\xE9 Column -->
      <ng-container matColumnDef="permis">
        <th mat-header-cell *matHeaderCellDef>Permis de conduire</th>
        <td mat-cell *matCellDef="let c">
          <div class="license-info">
            <span class="lic-num">{{ c.numeroPermis }}</span>
            @if (isLicenseExpired(c.dateExpirationPermis)) {
              <div class="expired-banner">
                <mat-icon style="font-size: 14px; width: 14px; height: 14px;">warning</mat-icon>
                EXPIR\xC9 ({{ c.dateExpirationPermis }})
              </div>
            } @else {
              <span class="lic-expiry valid">
                <mat-icon style="font-size: 14px; width: 14px; height: 14px;">check_circle</mat-icon>
                Expire le {{ c.dateExpirationPermis }}
              </span>
            }
          </div>
        </td>
      </ng-container>

      <!-- Cat\xE9gorie Client Column -->
      <ng-container matColumnDef="categorie">
        <th mat-header-cell *matHeaderCellDef>Cat\xE9gorie Fid\xE9lit\xE9</th>
        <td mat-cell *matCellDef="let c">
          <span class="category-badge" [ngClass]="'cat-' + c.categorieClient.toLowerCase()">
            @if (c.categorieClient === 'VIP') {
              <mat-icon style="font-size: 14px; width: 14px; height: 14px;">workspace_premium</mat-icon>
              VIP (-10%)
            } @else if (c.categorieClient === 'FIDELE') {
              <mat-icon style="font-size: 14px; width: 14px; height: 14px;">loyalty</mat-icon>
              Fid\xE8le (-5%)
            } @else {
              Standard
            }
          </span>
        </td>
      </ng-container>

      <!-- Date Inscription Column -->
      <ng-container matColumnDef="inscription">
        <th mat-header-cell *matHeaderCellDef>Inscrit le</th>
        <td mat-cell *matCellDef="let c">
          {{ c.dateInscription | date:'dd/MM/yyyy' }}
        </td>
      </ng-container>

      <!-- Actions Column -->
      <ng-container matColumnDef="actions">
        <th mat-header-cell *matHeaderCellDef style="text-align: right;">Actions</th>
        <td mat-cell *matCellDef="let c" style="text-align: right;">
          <a mat-icon-button color="primary" [routerLink]="['/clients', c.id]" matTooltip="Voir la fiche d\xE9taill\xE9e et l'\xE9ligibilit\xE9">
            <mat-icon>visibility</mat-icon>
          </a>
          <button mat-icon-button (click)="openClientForm(c)" matTooltip="Modifier les informations">
            <mat-icon>edit</mat-icon>
          </button>
          <button mat-icon-button color="warn" (click)="deleteClient(c)" matTooltip="Supprimer le client">
            <mat-icon>delete</mat-icon>
          </button>
        </td>
      </ng-container>

      <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
      <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
    </table>

    <!-- Paginator -->
    <mat-paginator
      [length]="filteredClients().length"
      [pageSize]="pageSize"
      [pageSizeOptions]="[5, 10, 20]"
      (page)="onPageChange($event)"
      aria-label="S\xE9lectionner la page">
    </mat-paginator>
  </div>
</div>
`, styles: ["/* src/app/features/clients/client-list/client-list.component.scss */\n.clients-table-card {\n  background: var(--bg-card);\n  border-radius: var(--radius-lg);\n  border: 1px solid var(--border-color);\n  box-shadow: var(--shadow-sm);\n  overflow: hidden;\n}\n.table-toolbar {\n  padding: 16px 20px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 16px;\n  border-bottom: 1px solid var(--border-color);\n}\n.table-toolbar .search-input {\n  width: 320px;\n}\n.clients-table {\n  width: 100%;\n}\n.clients-table th.mat-header-cell {\n  font-weight: 600;\n  color: var(--text-muted);\n  font-size: 0.76rem;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  background: var(--bg-main);\n  padding: 14px 16px;\n}\n.clients-table td.mat-cell {\n  padding: 14px 16px;\n  font-size: 0.88rem;\n  color: var(--text-secondary);\n  border-bottom: 1px solid #f3f4f6;\n}\n.clients-table tr.mat-row:hover {\n  background-color: var(--bg-main);\n}\n.client-identity {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.client-identity .client-avatar {\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  background: var(--primary-light);\n  color: var(--primary-dark);\n  font-weight: 700;\n  font-size: 0.82rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: 1px solid #cce3d3;\n}\n.client-identity .client-name-details {\n  display: flex;\n  flex-direction: column;\n}\n.client-identity .client-name-details .full-name {\n  font-weight: 600;\n  color: var(--text-main);\n}\n.client-identity .client-name-details .cin-sub {\n  font-size: 0.75rem;\n  color: var(--text-muted);\n  font-family: monospace;\n}\n.license-info {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.license-info .lic-num {\n  font-weight: 600;\n  font-size: 0.82rem;\n  font-family: monospace;\n}\n.license-info .lic-expiry {\n  font-size: 0.75rem;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.license-info .lic-expiry.valid {\n  color: var(--success-color);\n}\n.license-info .lic-expiry.expired {\n  color: var(--danger-color);\n  font-weight: 700;\n}\n.license-info .lic-expiry.expiring-soon {\n  color: var(--warning-color);\n  font-weight: 600;\n}\n.expired-banner {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  background: var(--danger-light);\n  color: var(--danger-color);\n  padding: 2px 8px;\n  border-radius: 4px;\n  font-size: 0.72rem;\n  font-weight: 700;\n}\n/*# sourceMappingURL=client-list.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ClientListComponent, { className: "ClientListComponent", filePath: "src/app/features/clients/client-list/client-list.component.ts", lineNumber: 37 });
})();
export {
  ClientListComponent
};
//# debugId=6170a376-43d9-5bab-821e-8f03f9bc3cbb
//# sourceMappingURL=chunk-PRTVE2A5.js.map
