import {
  VehiculeService
} from "./chunk-KQFS7ARY.js";
import {
  ClientService
} from "./chunk-HOFJNLMJ.js";
import {
  LocationService
} from "./chunk-WSK5FKR6.js";
import {
  ControlContainer,
  DefaultValueAccessor,
  ErrorStateMatcher,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  MatFormField,
  MatFormFieldModule,
  MatInput,
  MatInputModule,
  MatLabel,
  MatPrefix,
  MatSuffix,
  NgControlStatus,
  NgControlStatusGroup,
  NgModel,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-77HKTNQ3.js";
import {
  NotificationService
} from "./chunk-4O72U7KW.js";
import "./chunk-O2XZWFHP.js";
import {
  ActivatedRoute,
  BidiModule,
  CdkPortalOutlet,
  CommonModule,
  DatePipe,
  DecimalPipe,
  Directionality,
  ENTER,
  FocusKeyManager,
  FocusMonitor,
  MatButton,
  MatButtonModule,
  MatIcon,
  MatIconModule,
  MatRipple,
  MatRippleModule,
  NgClass,
  NgTemplateOutlet,
  Platform,
  PortalModule,
  Router,
  RouterLink,
  RouterModule,
  SPACE,
  TemplatePortal,
  _CdkPrivateStyleLoader,
  _IdGenerator,
  _StructuralStylesLoader,
  _VisuallyHiddenLoader,
  _animationsDisabled,
  _getFocusedElementPierceShadowDom,
  hasModifierKey
} from "./chunk-PE4WWOL6.js";
import {
  ChangeDetectorRef,
  Component,
  ContentChild,
  ContentChildren,
  Directive,
  ElementRef,
  EventEmitter,
  InjectionToken,
  Input,
  NgModule,
  NgZone,
  Output,
  QueryList,
  Renderer2,
  Service,
  Subject,
  Subscription,
  TemplateRef,
  ViewChild,
  ViewChildren,
  ViewContainerRef,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  inject,
  input,
  map,
  numberAttribute,
  of,
  setClassMetadata,
  signal,
  startWith,
  switchMap,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontentQuery,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdefineService,
  ɵɵdomProperty,
  ɵɵdomTemplate,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵinterpolate1,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction3,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtextInterpolate4,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-FRSAQ5AN.js";

// node_modules/@angular/cdk/fesm2022/stepper.mjs
var CdkStepHeader = class _CdkStepHeader {
  _elementRef = inject(ElementRef);
  focus() {
    this._elementRef.nativeElement.focus();
  }
  static \u0275fac = function CdkStepHeader_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkStepHeader)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _CdkStepHeader,
    selectors: [["", "cdkStepHeader", ""]],
    hostAttrs: ["role", "tab"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkStepHeader, [{
    type: Directive,
    args: [{
      selector: "[cdkStepHeader]",
      host: {
        "role": "tab"
      }
    }]
  }], null, null);
})();
var CdkStepLabel = class _CdkStepLabel {
  template = inject(TemplateRef);
  static \u0275fac = function CdkStepLabel_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkStepLabel)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _CdkStepLabel,
    selectors: [["", "cdkStepLabel", ""]]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkStepLabel, [{
    type: Directive,
    args: [{
      selector: "[cdkStepLabel]"
    }]
  }], null, null);
})();
var STEP_STATE = {
  NUMBER: "number",
  EDIT: "edit",
  DONE: "done",
  ERROR: "error"
};
var STEPPER_GLOBAL_OPTIONS = new InjectionToken("STEPPER_GLOBAL_OPTIONS");
var CdkStep = class _CdkStep {
  _stepperOptions;
  _stepper = inject(CdkStepper);
  _displayDefaultIndicatorType;
  stepLabel;
  _childForms;
  content;
  stepControl;
  get interacted() {
    return this._interacted();
  }
  set interacted(value) {
    this._interacted.set(value);
  }
  _interacted = signal(false, ...ngDevMode ? [{
    debugName: "_interacted"
  }] : []);
  interactedStream = new EventEmitter();
  label;
  errorMessage;
  ariaLabel;
  ariaLabelledby;
  get state() {
    return this._state();
  }
  set state(value) {
    this._state.set(value);
  }
  _state = signal(void 0, ...ngDevMode ? [{
    debugName: "_state"
  }] : []);
  get editable() {
    return this._editable();
  }
  set editable(value) {
    this._editable.set(value);
  }
  _editable = signal(true, ...ngDevMode ? [{
    debugName: "_editable"
  }] : []);
  optional = false;
  get completed() {
    const override = this._completedOverride();
    const interacted = this._interacted();
    if (override != null) {
      return override;
    }
    return interacted && (!this.stepControl || isValid(this.stepControl));
  }
  set completed(value) {
    this._completedOverride.set(value);
  }
  _completedOverride = signal(null, ...ngDevMode ? [{
    debugName: "_completedOverride"
  }] : []);
  index = signal(-1, ...ngDevMode ? [{
    debugName: "index"
  }] : []);
  isSelected = computed(() => this._stepper.selectedIndex === this.index(), ...ngDevMode ? [{
    debugName: "isSelected"
  }] : []);
  indicatorType = computed(() => {
    const selected = this.isSelected();
    const completed = this.completed;
    const defaultState = this._state() ?? STEP_STATE.NUMBER;
    const editable = this._editable();
    if (this._showError() && this.hasError && !selected) {
      return STEP_STATE.ERROR;
    }
    if (this._displayDefaultIndicatorType) {
      if (!completed || selected) {
        return STEP_STATE.NUMBER;
      }
      return editable ? STEP_STATE.EDIT : STEP_STATE.DONE;
    } else {
      if (completed && !selected) {
        return STEP_STATE.DONE;
      } else if (completed && selected) {
        return defaultState;
      }
      return editable && selected ? STEP_STATE.EDIT : defaultState;
    }
  }, ...ngDevMode ? [{
    debugName: "indicatorType"
  }] : []);
  isNavigable = computed(() => {
    const isSelected = this.isSelected();
    const isCompleted = this.completed;
    return isCompleted || isSelected || !this._stepper.linear;
  }, ...ngDevMode ? [{
    debugName: "isNavigable"
  }] : []);
  get hasError() {
    const customError = this._customError();
    return customError == null ? this._getDefaultError() : customError;
  }
  set hasError(value) {
    this._customError.set(value);
  }
  _customError = signal(null, ...ngDevMode ? [{
    debugName: "_customError"
  }] : []);
  _getDefaultError() {
    return this.interacted && !!this.stepControl && isInvalid(this.stepControl);
  }
  constructor() {
    const stepperOptions = inject(STEPPER_GLOBAL_OPTIONS, {
      optional: true
    });
    this._stepperOptions = stepperOptions ? stepperOptions : {};
    this._displayDefaultIndicatorType = this._stepperOptions.displayDefaultIndicatorType !== false;
  }
  select() {
    this._stepper.selected = this;
  }
  reset() {
    this._interacted.set(false);
    if (this._completedOverride() != null) {
      this._completedOverride.set(false);
    }
    if (this._customError() != null) {
      this._customError.set(false);
    }
    if (this.stepControl) {
      this._childForms?.forEach((form) => form.resetForm?.());
      reset(this.stepControl);
    }
  }
  ngOnChanges() {
    this._stepper._stateChanged();
  }
  _markAsInteracted() {
    if (!this._interacted()) {
      this._interacted.set(true);
      this.interactedStream.emit(this);
    }
  }
  _showError() {
    return this._stepperOptions.showError ?? this._customError() != null;
  }
  static \u0275fac = function CdkStep_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkStep)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = ["*"];
    function CdkStep_ng_template_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projection(0);
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _CdkStep,
      selectors: [["cdk-step"]],
      contentQueries: function CdkStep_ContentQueries(rf, ctx, dirIndex) {
        if (rf & 1) {
          \u0275\u0275contentQuery(dirIndex, CdkStepLabel, 5)(dirIndex, ControlContainer, 5);
        }
        if (rf & 2) {
          let _t = void 0;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.stepLabel = _t.first);
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._childForms = _t);
        }
      },
      viewQuery: function CdkStep_Query(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275viewQuery(TemplateRef, 7);
        }
        if (rf & 2) {
          let _t = void 0;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.content = _t.first);
        }
      },
      inputs: {
        stepControl: "stepControl",
        label: "label",
        errorMessage: "errorMessage",
        ariaLabel: [0, "aria-label", "ariaLabel"],
        ariaLabelledby: [0, "aria-labelledby", "ariaLabelledby"],
        state: "state",
        editable: [2, "editable", "editable", booleanAttribute],
        optional: [2, "optional", "optional", booleanAttribute],
        completed: [2, "completed", "completed", booleanAttribute],
        hasError: [2, "hasError", "hasError", booleanAttribute]
      },
      outputs: {
        interactedStream: "interacted"
      },
      exportAs: ["cdkStep"],
      features: [\u0275\u0275NgOnChangesFeature],
      ngContentSelectors: _c0,
      decls: 1,
      vars: 0,
      template: function CdkStep_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275domTemplate(0, CdkStep_ng_template_0_Template, 1, 0, "ng-template");
        }
      },
      encapsulation: 2
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkStep, [{
    type: Component,
    args: [{
      selector: "cdk-step",
      exportAs: "cdkStep",
      template: "<ng-template><ng-content/></ng-template>",
      encapsulation: ViewEncapsulation.None
    }]
  }], () => [], {
    stepLabel: [{
      type: ContentChild,
      args: [CdkStepLabel]
    }],
    _childForms: [{
      type: ContentChildren,
      args: [ControlContainer, {
        descendants: true
      }]
    }],
    content: [{
      type: ViewChild,
      args: [TemplateRef, {
        static: true
      }]
    }],
    stepControl: [{
      type: Input
    }],
    interactedStream: [{
      type: Output,
      args: ["interacted"]
    }],
    label: [{
      type: Input
    }],
    errorMessage: [{
      type: Input
    }],
    ariaLabel: [{
      type: Input,
      args: ["aria-label"]
    }],
    ariaLabelledby: [{
      type: Input,
      args: ["aria-labelledby"]
    }],
    state: [{
      type: Input
    }],
    editable: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    optional: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    completed: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    hasError: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }]
  });
})();
var CdkStepper = class _CdkStepper {
  _dir = inject(Directionality, {
    optional: true
  });
  _changeDetectorRef = inject(ChangeDetectorRef);
  _elementRef = inject(ElementRef);
  _destroyed = new Subject();
  _keyManager;
  _steps;
  steps = new QueryList();
  _stepHeader;
  _sortedHeaders = new QueryList();
  get linear() {
    return this._linear();
  }
  set linear(value) {
    this._linear.set(value);
  }
  _linear = signal(false, ...ngDevMode ? [{
    debugName: "_linear"
  }] : []);
  get selectedIndex() {
    return this._selectedIndex();
  }
  set selectedIndex(index) {
    if (this._steps) {
      if (!this._isValidIndex(index) && (typeof ngDevMode === "undefined" || ngDevMode)) {
        throw Error("cdkStepper: Cannot assign out-of-bounds value to `selectedIndex`.");
      }
      if (this.selectedIndex !== index) {
        this.selected?._markAsInteracted();
        if (!this._anyControlsInvalidOrPending(index) && (index >= this.selectedIndex || this.steps.toArray()[index].editable)) {
          this._updateSelectedItemIndex(index);
        }
      }
    } else {
      this._selectedIndex.set(index);
    }
  }
  _selectedIndex = signal(0, ...ngDevMode ? [{
    debugName: "_selectedIndex"
  }] : []);
  get selected() {
    return this.steps ? this.steps.toArray()[this.selectedIndex] : void 0;
  }
  set selected(step) {
    this.selectedIndex = step && this.steps ? this.steps.toArray().indexOf(step) : -1;
  }
  selectionChange = new EventEmitter();
  selectedIndexChange = new EventEmitter();
  _groupId = inject(_IdGenerator).getId("cdk-stepper-");
  get orientation() {
    return this._orientation;
  }
  set orientation(value) {
    this._orientation = value;
    if (this._keyManager) {
      this._keyManager.withVerticalOrientation(value === "vertical");
    }
  }
  _orientation = "horizontal";
  ngAfterContentInit() {
    this._steps.changes.pipe(startWith(this._steps), takeUntil(this._destroyed)).subscribe((steps) => {
      this.steps.reset(steps.filter((step) => step._stepper === this));
      this.steps.forEach((step, index) => step.index.set(index));
      this.steps.notifyOnChanges();
    });
  }
  ngAfterViewInit() {
    this._stepHeader.changes.pipe(startWith(this._stepHeader), takeUntil(this._destroyed)).subscribe((headers) => {
      this._sortedHeaders.reset(headers.toArray().sort((a, b) => {
        const documentPosition = a._elementRef.nativeElement.compareDocumentPosition(b._elementRef.nativeElement);
        return documentPosition & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
      }));
      this._sortedHeaders.notifyOnChanges();
    });
    this._keyManager = new FocusKeyManager(this._sortedHeaders).withWrap().withHomeAndEnd().withVerticalOrientation(this._orientation === "vertical");
    this._keyManager.updateActiveItem(this.selectedIndex);
    (this._dir ? this._dir.change : of()).pipe(startWith(this._layoutDirection()), takeUntil(this._destroyed)).subscribe((direction) => this._keyManager?.withHorizontalOrientation(direction));
    this._keyManager.updateActiveItem(this.selectedIndex);
    this.steps.changes.subscribe(() => {
      if (!this.selected) {
        this._selectedIndex.set(Math.max(this.selectedIndex - 1, 0));
      }
    });
    if (!this._isValidIndex(this.selectedIndex)) {
      this._selectedIndex.set(0);
    }
    if (this.linear && this.selectedIndex > 0) {
      const visitedSteps = this.steps.toArray().slice(0, this._selectedIndex());
      for (const step of visitedSteps) {
        step._markAsInteracted();
      }
    }
  }
  ngOnDestroy() {
    this._keyManager?.destroy();
    this.steps.destroy();
    this._sortedHeaders.destroy();
    this._destroyed.next();
    this._destroyed.complete();
  }
  next() {
    this.selectedIndex = Math.min(this._selectedIndex() + 1, this.steps.length - 1);
  }
  previous() {
    this.selectedIndex = Math.max(this._selectedIndex() - 1, 0);
  }
  reset() {
    this._updateSelectedItemIndex(0);
    this.steps.forEach((step) => step.reset());
    this._stateChanged();
  }
  _getStepLabelId(i) {
    return `${this._groupId}-label-${i}`;
  }
  _getStepContentId(i) {
    return `${this._groupId}-content-${i}`;
  }
  _stateChanged() {
    this._changeDetectorRef.markForCheck();
  }
  _getAnimationDirection(index) {
    const position = index - this._selectedIndex();
    if (position < 0) {
      return this._layoutDirection() === "rtl" ? "next" : "previous";
    } else if (position > 0) {
      return this._layoutDirection() === "rtl" ? "previous" : "next";
    }
    return "current";
  }
  _getFocusIndex() {
    return this._keyManager ? this._keyManager.activeItemIndex : this._selectedIndex();
  }
  _updateSelectedItemIndex(newIndex) {
    const stepsArray = this.steps.toArray();
    const selectedIndex = this._selectedIndex();
    this.selectionChange.emit({
      selectedIndex: newIndex,
      previouslySelectedIndex: selectedIndex,
      selectedStep: stepsArray[newIndex],
      previouslySelectedStep: stepsArray[selectedIndex]
    });
    if (this._keyManager) {
      this._containsFocus() ? this._keyManager.setActiveItem(newIndex) : this._keyManager.updateActiveItem(newIndex);
    }
    this._selectedIndex.set(newIndex);
    this.selectedIndexChange.emit(newIndex);
    this._stateChanged();
  }
  _onKeydown(event) {
    const hasModifier = hasModifierKey(event);
    const keyCode = event.keyCode;
    const manager = this._keyManager;
    if (manager?.activeItemIndex != null && !hasModifier && (keyCode === SPACE || keyCode === ENTER)) {
      this.selectedIndex = manager.activeItemIndex;
      event.preventDefault();
    } else {
      manager?.setFocusOrigin("keyboard").onKeydown(event);
    }
  }
  _anyControlsInvalidOrPending(index) {
    if (this.linear && index >= 0) {
      return this.steps.toArray().slice(0, index).some((step) => {
        const control = step.stepControl;
        const isIncomplete = control ? isInvalid(control) || isPending(control) || !step.interacted : !step.completed;
        return isIncomplete && !step.optional && !step._completedOverride();
      });
    }
    return false;
  }
  _layoutDirection() {
    return this._dir && this._dir.value === "rtl" ? "rtl" : "ltr";
  }
  _containsFocus() {
    const stepperElement = this._elementRef.nativeElement;
    const focusedElement = _getFocusedElementPierceShadowDom();
    return stepperElement === focusedElement || stepperElement.contains(focusedElement);
  }
  _isValidIndex(index) {
    return index > -1 && (!this.steps || index < this.steps.length);
  }
  static \u0275fac = function CdkStepper_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkStepper)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _CdkStepper,
    selectors: [["", "cdkStepper", ""]],
    contentQueries: function CdkStepper_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        \u0275\u0275contentQuery(dirIndex, CdkStep, 5)(dirIndex, CdkStepHeader, 5);
      }
      if (rf & 2) {
        let _t = void 0;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._steps = _t);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._stepHeader = _t);
      }
    },
    inputs: {
      linear: [2, "linear", "linear", booleanAttribute],
      selectedIndex: [2, "selectedIndex", "selectedIndex", numberAttribute],
      selected: "selected",
      orientation: "orientation"
    },
    outputs: {
      selectionChange: "selectionChange",
      selectedIndexChange: "selectedIndexChange"
    },
    exportAs: ["cdkStepper"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkStepper, [{
    type: Directive,
    args: [{
      selector: "[cdkStepper]",
      exportAs: "cdkStepper"
    }]
  }], null, {
    _steps: [{
      type: ContentChildren,
      args: [CdkStep, {
        descendants: true
      }]
    }],
    _stepHeader: [{
      type: ContentChildren,
      args: [CdkStepHeader, {
        descendants: true
      }]
    }],
    linear: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    selectedIndex: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    selected: [{
      type: Input
    }],
    selectionChange: [{
      type: Output
    }],
    selectedIndexChange: [{
      type: Output
    }],
    orientation: [{
      type: Input
    }]
  });
})();
function isField(value) {
  return typeof value === "function";
}
function isValid(control) {
  return isField(control) ? control().valid() : control.valid;
}
function isInvalid(control) {
  return isField(control) ? control().invalid() : control.invalid;
}
function isPending(control) {
  return isField(control) ? control().pending() : control.pending;
}
function reset(control) {
  if (isField(control)) {
    control().reset();
  } else {
    control.reset();
  }
}
var CdkStepperNext = class _CdkStepperNext {
  _stepper = inject(CdkStepper);
  type = "submit";
  static \u0275fac = function CdkStepperNext_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkStepperNext)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _CdkStepperNext,
    selectors: [["button", "cdkStepperNext", ""]],
    hostVars: 1,
    hostBindings: function CdkStepperNext_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("click", function CdkStepperNext_click_HostBindingHandler() {
          return ctx._stepper.next();
        });
      }
      if (rf & 2) {
        \u0275\u0275domProperty("type", ctx.type);
      }
    },
    inputs: {
      type: "type"
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkStepperNext, [{
    type: Directive,
    args: [{
      selector: "button[cdkStepperNext]",
      host: {
        "[type]": "type",
        "(click)": "_stepper.next()"
      }
    }]
  }], null, {
    type: [{
      type: Input
    }]
  });
})();
var CdkStepperPrevious = class _CdkStepperPrevious {
  _stepper = inject(CdkStepper);
  type = "button";
  static \u0275fac = function CdkStepperPrevious_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkStepperPrevious)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _CdkStepperPrevious,
    selectors: [["button", "cdkStepperPrevious", ""]],
    hostVars: 1,
    hostBindings: function CdkStepperPrevious_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("click", function CdkStepperPrevious_click_HostBindingHandler() {
          return ctx._stepper.previous();
        });
      }
      if (rf & 2) {
        \u0275\u0275domProperty("type", ctx.type);
      }
    },
    inputs: {
      type: "type"
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkStepperPrevious, [{
    type: Directive,
    args: [{
      selector: "button[cdkStepperPrevious]",
      host: {
        "[type]": "type",
        "(click)": "_stepper.previous()"
      }
    }]
  }], null, {
    type: [{
      type: Input
    }]
  });
})();
var CdkStepperModule = class _CdkStepperModule {
  static \u0275fac = function CdkStepperModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkStepperModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _CdkStepperModule,
    imports: [BidiModule, CdkStep, CdkStepper, CdkStepHeader, CdkStepLabel, CdkStepperNext, CdkStepperPrevious],
    exports: [CdkStep, CdkStepper, CdkStepHeader, CdkStepLabel, CdkStepperNext, CdkStepperPrevious]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [BidiModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkStepperModule, [{
    type: NgModule,
    args: [{
      imports: [BidiModule, CdkStep, CdkStepper, CdkStepHeader, CdkStepLabel, CdkStepperNext, CdkStepperPrevious],
      exports: [CdkStep, CdkStepper, CdkStepHeader, CdkStepLabel, CdkStepperNext, CdkStepperPrevious]
    }]
  }], null, null);
})();

// node_modules/@angular/material/fesm2022/stepper.mjs
var MatStepLabel = class _MatStepLabel extends CdkStepLabel {
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275MatStepLabel_BaseFactory = void 0;
    return function MatStepLabel_Factory(__ngFactoryType__) {
      return (\u0275MatStepLabel_BaseFactory || (\u0275MatStepLabel_BaseFactory = \u0275\u0275getInheritedFactory(_MatStepLabel)))(__ngFactoryType__ || _MatStepLabel);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatStepLabel,
    selectors: [["", "matStepLabel", ""]],
    features: [\u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatStepLabel, [{
    type: Directive,
    args: [{
      selector: "[matStepLabel]"
    }]
  }], null, null);
})();
var MatStepperIntl = class _MatStepperIntl {
  changes = new Subject();
  optionalLabel = "Optional";
  completedLabel = "Completed";
  editableLabel = "Editable";
  static \u0275fac = function MatStepperIntl_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatStepperIntl)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({
    token: _MatStepperIntl,
    factory: _MatStepperIntl.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatStepperIntl, [{
    type: Service
  }], null, null);
})();
var MatStepHeader = class _MatStepHeader extends CdkStepHeader {
  _intl = inject(MatStepperIntl);
  _focusMonitor = inject(FocusMonitor);
  _intlSubscription;
  state;
  label;
  errorMessage;
  iconOverrides;
  index;
  selected = false;
  active = false;
  optional = false;
  disableRipple = false;
  color;
  constructor() {
    super();
    const styleLoader = inject(_CdkPrivateStyleLoader);
    styleLoader.load(_StructuralStylesLoader);
    styleLoader.load(_VisuallyHiddenLoader);
    const changeDetectorRef = inject(ChangeDetectorRef);
    this._intlSubscription = this._intl.changes.subscribe(() => changeDetectorRef.markForCheck());
  }
  ngAfterViewInit() {
    this._focusMonitor.monitor(this._elementRef, true);
  }
  ngOnDestroy() {
    this._intlSubscription.unsubscribe();
    this._focusMonitor.stopMonitoring(this._elementRef);
  }
  focus(origin, options) {
    if (origin) {
      this._focusMonitor.focusVia(this._elementRef, origin, options);
    } else {
      this._elementRef.nativeElement.focus(options);
    }
  }
  _stringLabel() {
    return this.label instanceof MatStepLabel ? null : this.label;
  }
  _templateLabel() {
    return this.label instanceof MatStepLabel ? this.label : null;
  }
  _getHostElement() {
    return this._elementRef.nativeElement;
  }
  _getDefaultTextForState(state) {
    if (state == "number") {
      return `${this.index + 1}`;
    }
    if (state == "edit") {
      return "create";
    }
    if (state == "error") {
      return "warning";
    }
    return state;
  }
  _hasEmptyLabel() {
    return !this._stringLabel() && !this._templateLabel() && !this._hasOptionalLabel() && !this._hasErrorLabel();
  }
  _hasOptionalLabel() {
    return this.optional && this.state !== "error";
  }
  _hasErrorLabel() {
    return this.state === "error";
  }
  static \u0275fac = function MatStepHeader_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatStepHeader)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = (a0, a1, a2) => ({
      index: a0,
      active: a1,
      optional: a2
    });
    function MatStepHeader_Conditional_3_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementContainer(0, 2);
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext();
        \u0275\u0275property("ngTemplateOutlet", ctx_r0.iconOverrides[ctx_r0.state])("ngTemplateOutletContext", \u0275\u0275pureFunction3(2, _c0, ctx_r0.index, ctx_r0.active, ctx_r0.optional));
      }
    }
    function MatStepHeader_Conditional_4_Case_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "span", 7);
        \u0275\u0275text(1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext(2);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx_r0._getDefaultTextForState(ctx_r0.state));
      }
    }
    function MatStepHeader_Conditional_4_Case_1_Conditional_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "span", 8);
        \u0275\u0275text(1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext(3);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx_r0._intl.completedLabel);
      }
    }
    function MatStepHeader_Conditional_4_Case_1_Conditional_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "span", 8);
        \u0275\u0275text(1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext(3);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx_r0._intl.editableLabel);
      }
    }
    function MatStepHeader_Conditional_4_Case_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, MatStepHeader_Conditional_4_Case_1_Conditional_0_Template, 2, 1, "span", 8)(1, MatStepHeader_Conditional_4_Case_1_Conditional_1_Template, 2, 1, "span", 8);
        \u0275\u0275elementStart(2, "mat-icon", 7);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext(2);
        \u0275\u0275conditional(ctx_r0.state === "done" ? 0 : ctx_r0.state === "edit" ? 1 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx_r0._getDefaultTextForState(ctx_r0.state));
      }
    }
    function MatStepHeader_Conditional_4_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, MatStepHeader_Conditional_4_Case_0_Template, 2, 1, "span", 7)(1, MatStepHeader_Conditional_4_Case_1_Template, 4, 2);
      }
      if (rf & 2) {
        let tmp_1_0 = void 0;
        const ctx_r0 = \u0275\u0275nextContext();
        \u0275\u0275conditional((tmp_1_0 = ctx_r0.state) === "number" ? 0 : 1);
      }
    }
    function MatStepHeader_Conditional_6_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 4);
        \u0275\u0275elementContainer(1, 9);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("ngTemplateOutlet", ctx.template);
      }
    }
    function MatStepHeader_Conditional_7_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 4);
        \u0275\u0275text(1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext();
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx_r0.label);
      }
    }
    function MatStepHeader_Conditional_8_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 5);
        \u0275\u0275text(1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext();
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx_r0._intl.optionalLabel);
      }
    }
    function MatStepHeader_Conditional_9_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 6);
        \u0275\u0275text(1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext();
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx_r0.errorMessage);
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _MatStepHeader,
      selectors: [["mat-step-header"]],
      hostAttrs: ["role", "", 1, "mat-step-header"],
      hostVars: 4,
      hostBindings: function MatStepHeader_HostBindings(rf, ctx) {
        if (rf & 2) {
          \u0275\u0275classMap("mat-" + (ctx.color || "primary"));
          \u0275\u0275classProp("mat-step-header-empty-label", ctx._hasEmptyLabel());
        }
      },
      inputs: {
        state: "state",
        label: "label",
        errorMessage: "errorMessage",
        iconOverrides: "iconOverrides",
        index: "index",
        selected: "selected",
        active: "active",
        optional: "optional",
        disableRipple: "disableRipple",
        color: "color"
      },
      features: [\u0275\u0275InheritDefinitionFeature],
      decls: 10,
      vars: 17,
      consts: [["matRipple", "", 1, "mat-step-header-ripple", "mat-focus-indicator", 3, "matRippleTrigger", "matRippleDisabled"], [1, "mat-step-icon-content"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "mat-step-label"], [1, "mat-step-text-label"], [1, "mat-step-optional"], [1, "mat-step-sub-label-error"], ["aria-hidden", "true"], [1, "cdk-visually-hidden"], [3, "ngTemplateOutlet"]],
      template: function MatStepHeader_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275element(0, "div", 0);
          \u0275\u0275elementStart(1, "div")(2, "div", 1);
          \u0275\u0275conditionalCreate(3, MatStepHeader_Conditional_3_Template, 1, 6, "ng-container", 2)(4, MatStepHeader_Conditional_4_Template, 2, 1);
          \u0275\u0275elementEnd()();
          \u0275\u0275elementStart(5, "div", 3);
          \u0275\u0275conditionalCreate(6, MatStepHeader_Conditional_6_Template, 2, 1, "div", 4)(7, MatStepHeader_Conditional_7_Template, 2, 1, "div", 4);
          \u0275\u0275conditionalCreate(8, MatStepHeader_Conditional_8_Template, 2, 1, "div", 5);
          \u0275\u0275conditionalCreate(9, MatStepHeader_Conditional_9_Template, 2, 1, "div", 6);
          \u0275\u0275elementEnd();
        }
        if (rf & 2) {
          let tmp_8_0 = void 0;
          \u0275\u0275property("matRippleTrigger", ctx._getHostElement())("matRippleDisabled", ctx.disableRipple);
          \u0275\u0275advance();
          \u0275\u0275classMap(\u0275\u0275interpolate1("mat-step-icon-state-", ctx.state, " mat-step-icon"));
          \u0275\u0275classProp("mat-step-icon-selected", ctx.selected);
          \u0275\u0275advance(2);
          \u0275\u0275conditional(ctx.iconOverrides && ctx.iconOverrides[ctx.state] ? 3 : 4);
          \u0275\u0275advance(2);
          \u0275\u0275classProp("mat-step-label-active", ctx.active)("mat-step-label-selected", ctx.selected)("mat-step-label-error", ctx.state == "error");
          \u0275\u0275advance();
          \u0275\u0275conditional((tmp_8_0 = ctx._templateLabel()) ? 6 : ctx._stringLabel() ? 7 : -1, tmp_8_0);
          \u0275\u0275advance(2);
          \u0275\u0275conditional(ctx._hasOptionalLabel() ? 8 : -1);
          \u0275\u0275advance();
          \u0275\u0275conditional(ctx._hasErrorLabel() ? 9 : -1);
        }
      },
      dependencies: [MatRipple, NgTemplateOutlet, MatIcon],
      styles: ['.mat-step-header {\n  overflow: hidden;\n  outline: none;\n  cursor: pointer;\n  position: relative;\n  box-sizing: content-box;\n  -webkit-tap-highlight-color: transparent;\n}\n.mat-step-header:focus-visible .mat-focus-indicator::before {\n  content: "";\n}\n.mat-step-header:hover[aria-disabled=true] {\n  cursor: default;\n}\n.mat-step-header:hover:not([aria-disabled]), .mat-step-header:hover[aria-disabled=false] {\n  background-color: var(--%NS%mat-stepper-header-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));\n  border-radius: var(--%NS%mat-stepper-header-hover-state-layer-shape, var(--%NS%mat-sys-corner-medium));\n}\n.mat-step-header:hover:not([aria-disabled]) .mat-step-header-ripple::before, .mat-step-header:hover[aria-disabled=false] .mat-step-header-ripple::before {\n  border-radius: var(--%NS%mat-stepper-header-hover-state-layer-shape, var(--%NS%mat-sys-corner-medium));\n}\n.mat-step-header.cdk-keyboard-focused, .mat-step-header.cdk-program-focused {\n  background-color: var(--%NS%mat-stepper-header-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));\n  border-radius: var(--%NS%mat-stepper-header-focus-state-layer-shape, var(--%NS%mat-sys-corner-medium));\n}\n.mat-step-header.cdk-keyboard-focused .mat-step-header-ripple::before, .mat-step-header.cdk-program-focused .mat-step-header-ripple::before {\n  border-radius: var(--%NS%mat-stepper-header-focus-state-layer-shape, var(--%NS%mat-sys-corner-medium));\n}\n@media (hover: none) {\n  .mat-step-header:hover {\n    background: none;\n  }\n}\n@media (forced-colors: active) {\n  .mat-step-header {\n    outline: solid 1px;\n  }\n  .mat-step-header[aria-selected=true] .mat-step-label {\n    text-decoration: underline;\n  }\n  .mat-step-header[aria-disabled=true] {\n    outline-color: GrayText;\n  }\n  .mat-step-header[aria-disabled=true] .mat-step-label,\n  .mat-step-header[aria-disabled=true] .mat-step-icon,\n  .mat-step-header[aria-disabled=true] .mat-step-optional {\n    color: GrayText;\n  }\n}\n\n.mat-step-optional {\n  font-size: 12px;\n  color: var(--%NS%mat-stepper-header-optional-label-text-color, var(--%NS%mat-sys-on-surface-variant));\n}\n\n.mat-step-sub-label-error {\n  font-size: 12px;\n  font-weight: normal;\n}\n\n.mat-step-icon {\n  border-radius: var(--%NS%mat-stepper-header-icon-shape, var(--%NS%mat-sys-corner-full));\n  height: 24px;\n  width: 24px;\n  flex-shrink: 0;\n  position: relative;\n  color: var(--%NS%mat-stepper-header-icon-foreground-color, var(--%NS%mat-sys-surface));\n  background-color: var(--%NS%mat-stepper-header-icon-background-color, var(--%NS%mat-sys-on-surface-variant));\n}\n\n.mat-step-icon-content {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  display: flex;\n}\n\n.mat-step-icon .mat-icon {\n  font-size: 16px;\n  height: 16px;\n  width: 16px;\n}\n\n.mat-step-icon-state-error {\n  background-color: var(--%NS%mat-stepper-header-error-state-icon-background-color, transparent);\n  color: var(--%NS%mat-stepper-header-error-state-icon-foreground-color, var(--%NS%mat-sys-error));\n}\n.mat-step-icon-state-error .mat-icon {\n  font-size: 24px;\n  height: 24px;\n  width: 24px;\n}\n\n.mat-step-label {\n  display: inline-block;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  min-width: 50px;\n  vertical-align: middle;\n  font-family: var(--%NS%mat-stepper-header-label-text-font, var(--%NS%mat-sys-title-small-font));\n  font-size: var(--%NS%mat-stepper-header-label-text-size, var(--%NS%mat-sys-title-small-size));\n  font-weight: var(--%NS%mat-stepper-header-label-text-weight, var(--%NS%mat-sys-title-small-weight));\n  color: var(--%NS%mat-stepper-header-label-text-color, var(--%NS%mat-sys-on-surface-variant));\n}\n.mat-step-label.mat-step-label-active {\n  color: var(--%NS%mat-stepper-header-selected-state-label-text-color, var(--%NS%mat-sys-on-surface-variant));\n}\n.mat-step-label.mat-step-label-error {\n  color: var(--%NS%mat-stepper-header-error-state-label-text-color, var(--%NS%mat-sys-error));\n  font-size: var(--%NS%mat-stepper-header-error-state-label-text-size, var(--%NS%mat-sys-title-small-size));\n}\n.mat-step-label.mat-step-label-selected {\n  font-size: var(--%NS%mat-stepper-header-selected-state-label-text-size, var(--%NS%mat-sys-title-small-size));\n  font-weight: var(--%NS%mat-stepper-header-selected-state-label-text-weight, var(--%NS%mat-sys-title-small-weight));\n}\n.mat-step-header-empty-label .mat-step-label {\n  min-width: 0;\n}\n\n.mat-step-text-label {\n  text-overflow: ellipsis;\n  overflow: hidden;\n}\n\n.mat-step-header .mat-step-header-ripple {\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  position: absolute;\n  pointer-events: none;\n}\n\n.mat-step-icon-selected {\n  background-color: var(--%NS%mat-stepper-header-selected-state-icon-background-color, var(--%NS%mat-sys-primary));\n  color: var(--%NS%mat-stepper-header-selected-state-icon-foreground-color, var(--%NS%mat-sys-on-primary));\n}\n\n.mat-step-icon-state-done {\n  background-color: var(--%NS%mat-stepper-header-done-state-icon-background-color, var(--%NS%mat-sys-primary));\n  color: var(--%NS%mat-stepper-header-done-state-icon-foreground-color, var(--%NS%mat-sys-on-primary));\n}\n\n.mat-step-icon-state-edit {\n  background-color: var(--%NS%mat-stepper-header-edit-state-icon-background-color, var(--%NS%mat-sys-primary));\n  color: var(--%NS%mat-stepper-header-edit-state-icon-foreground-color, var(--%NS%mat-sys-on-primary));\n}\n'],
      encapsulation: 2
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatStepHeader, [{
    type: Component,
    args: [{
      selector: "mat-step-header",
      host: {
        "class": "mat-step-header",
        "[class.mat-step-header-empty-label]": "_hasEmptyLabel()",
        "[class]": '"mat-" + (color || "primary")',
        "role": ""
      },
      encapsulation: ViewEncapsulation.None,
      imports: [MatRipple, NgTemplateOutlet, MatIcon],
      template: `<div class="mat-step-header-ripple mat-focus-indicator" matRipple
     [matRippleTrigger]="_getHostElement()"
     [matRippleDisabled]="disableRipple"></div>

<div class="mat-step-icon-state-{{state}} mat-step-icon" [class.mat-step-icon-selected]="selected">
  <div class="mat-step-icon-content">
    @if (iconOverrides && iconOverrides[state]) {
      <ng-container
        [ngTemplateOutlet]="iconOverrides[state]"
        [ngTemplateOutletContext]="{index, active, optional}"></ng-container>
    } @else {
      @switch (state) {
        @case ('number') {
          <span aria-hidden="true">{{_getDefaultTextForState(state)}}</span>
        }

        @default {
          @if (state === 'done') {
            <span class="cdk-visually-hidden">{{_intl.completedLabel}}</span>
          } @else if (state === 'edit') {
            <span class="cdk-visually-hidden">{{_intl.editableLabel}}</span>
          }

          <mat-icon aria-hidden="true">{{_getDefaultTextForState(state)}}</mat-icon>
        }
      }
    }
  </div>
</div>
<div class="mat-step-label"
     [class.mat-step-label-active]="active"
     [class.mat-step-label-selected]="selected"
     [class.mat-step-label-error]="state == 'error'">
  @if (_templateLabel(); as templateLabel) {
    <!-- If there is a label template, use it. -->
    <div class="mat-step-text-label">
      <ng-container [ngTemplateOutlet]="templateLabel.template"></ng-container>
    </div>
  } @else if (_stringLabel()) {
    <!-- If there is no label template, fall back to the text label. -->
    <div class="mat-step-text-label">{{label}}</div>
  }

  @if (_hasOptionalLabel()) {
    <div class="mat-step-optional">{{_intl.optionalLabel}}</div>
  }

  @if (_hasErrorLabel()) {
    <div class="mat-step-sub-label-error">{{errorMessage}}</div>
  }
</div>

`,
      styles: ['.mat-step-header {\n  overflow: hidden;\n  outline: none;\n  cursor: pointer;\n  position: relative;\n  box-sizing: content-box;\n  -webkit-tap-highlight-color: transparent;\n}\n.mat-step-header:focus-visible .mat-focus-indicator::before {\n  content: "";\n}\n.mat-step-header:hover[aria-disabled=true] {\n  cursor: default;\n}\n.mat-step-header:hover:not([aria-disabled]), .mat-step-header:hover[aria-disabled=false] {\n  background-color: var(--mat-stepper-header-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent));\n  border-radius: var(--mat-stepper-header-hover-state-layer-shape, var(--mat-sys-corner-medium));\n}\n.mat-step-header:hover:not([aria-disabled]) .mat-step-header-ripple::before, .mat-step-header:hover[aria-disabled=false] .mat-step-header-ripple::before {\n  border-radius: var(--mat-stepper-header-hover-state-layer-shape, var(--mat-sys-corner-medium));\n}\n.mat-step-header.cdk-keyboard-focused, .mat-step-header.cdk-program-focused {\n  background-color: var(--mat-stepper-header-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent));\n  border-radius: var(--mat-stepper-header-focus-state-layer-shape, var(--mat-sys-corner-medium));\n}\n.mat-step-header.cdk-keyboard-focused .mat-step-header-ripple::before, .mat-step-header.cdk-program-focused .mat-step-header-ripple::before {\n  border-radius: var(--mat-stepper-header-focus-state-layer-shape, var(--mat-sys-corner-medium));\n}\n@media (hover: none) {\n  .mat-step-header:hover {\n    background: none;\n  }\n}\n@media (forced-colors: active) {\n  .mat-step-header {\n    outline: solid 1px;\n  }\n  .mat-step-header[aria-selected=true] .mat-step-label {\n    text-decoration: underline;\n  }\n  .mat-step-header[aria-disabled=true] {\n    outline-color: GrayText;\n  }\n  .mat-step-header[aria-disabled=true] .mat-step-label,\n  .mat-step-header[aria-disabled=true] .mat-step-icon,\n  .mat-step-header[aria-disabled=true] .mat-step-optional {\n    color: GrayText;\n  }\n}\n\n.mat-step-optional {\n  font-size: 12px;\n  color: var(--mat-stepper-header-optional-label-text-color, var(--mat-sys-on-surface-variant));\n}\n\n.mat-step-sub-label-error {\n  font-size: 12px;\n  font-weight: normal;\n}\n\n.mat-step-icon {\n  border-radius: var(--mat-stepper-header-icon-shape, var(--mat-sys-corner-full));\n  height: 24px;\n  width: 24px;\n  flex-shrink: 0;\n  position: relative;\n  color: var(--mat-stepper-header-icon-foreground-color, var(--mat-sys-surface));\n  background-color: var(--mat-stepper-header-icon-background-color, var(--mat-sys-on-surface-variant));\n}\n\n.mat-step-icon-content {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  display: flex;\n}\n\n.mat-step-icon .mat-icon {\n  font-size: 16px;\n  height: 16px;\n  width: 16px;\n}\n\n.mat-step-icon-state-error {\n  background-color: var(--mat-stepper-header-error-state-icon-background-color, transparent);\n  color: var(--mat-stepper-header-error-state-icon-foreground-color, var(--mat-sys-error));\n}\n.mat-step-icon-state-error .mat-icon {\n  font-size: 24px;\n  height: 24px;\n  width: 24px;\n}\n\n.mat-step-label {\n  display: inline-block;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  min-width: 50px;\n  vertical-align: middle;\n  font-family: var(--mat-stepper-header-label-text-font, var(--mat-sys-title-small-font));\n  font-size: var(--mat-stepper-header-label-text-size, var(--mat-sys-title-small-size));\n  font-weight: var(--mat-stepper-header-label-text-weight, var(--mat-sys-title-small-weight));\n  color: var(--mat-stepper-header-label-text-color, var(--mat-sys-on-surface-variant));\n}\n.mat-step-label.mat-step-label-active {\n  color: var(--mat-stepper-header-selected-state-label-text-color, var(--mat-sys-on-surface-variant));\n}\n.mat-step-label.mat-step-label-error {\n  color: var(--mat-stepper-header-error-state-label-text-color, var(--mat-sys-error));\n  font-size: var(--mat-stepper-header-error-state-label-text-size, var(--mat-sys-title-small-size));\n}\n.mat-step-label.mat-step-label-selected {\n  font-size: var(--mat-stepper-header-selected-state-label-text-size, var(--mat-sys-title-small-size));\n  font-weight: var(--mat-stepper-header-selected-state-label-text-weight, var(--mat-sys-title-small-weight));\n}\n.mat-step-header-empty-label .mat-step-label {\n  min-width: 0;\n}\n\n.mat-step-text-label {\n  text-overflow: ellipsis;\n  overflow: hidden;\n}\n\n.mat-step-header .mat-step-header-ripple {\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  position: absolute;\n  pointer-events: none;\n}\n\n.mat-step-icon-selected {\n  background-color: var(--mat-stepper-header-selected-state-icon-background-color, var(--mat-sys-primary));\n  color: var(--mat-stepper-header-selected-state-icon-foreground-color, var(--mat-sys-on-primary));\n}\n\n.mat-step-icon-state-done {\n  background-color: var(--mat-stepper-header-done-state-icon-background-color, var(--mat-sys-primary));\n  color: var(--mat-stepper-header-done-state-icon-foreground-color, var(--mat-sys-on-primary));\n}\n\n.mat-step-icon-state-edit {\n  background-color: var(--mat-stepper-header-edit-state-icon-background-color, var(--mat-sys-primary));\n  color: var(--mat-stepper-header-edit-state-icon-foreground-color, var(--mat-sys-on-primary));\n}\n']
    }]
  }], () => [], {
    state: [{
      type: Input
    }],
    label: [{
      type: Input
    }],
    errorMessage: [{
      type: Input
    }],
    iconOverrides: [{
      type: Input
    }],
    index: [{
      type: Input
    }],
    selected: [{
      type: Input
    }],
    active: [{
      type: Input
    }],
    optional: [{
      type: Input
    }],
    disableRipple: [{
      type: Input
    }],
    color: [{
      type: Input
    }]
  });
})();
var MatStepperIcon = class _MatStepperIcon {
  templateRef = inject(TemplateRef);
  name;
  static \u0275fac = function MatStepperIcon_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatStepperIcon)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatStepperIcon,
    selectors: [["ng-template", "matStepperIcon", ""]],
    inputs: {
      name: [0, "matStepperIcon", "name"]
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatStepperIcon, [{
    type: Directive,
    args: [{
      selector: "ng-template[matStepperIcon]"
    }]
  }], null, {
    name: [{
      type: Input,
      args: ["matStepperIcon"]
    }]
  });
})();
var MatStepContent = class _MatStepContent {
  _template = inject(TemplateRef);
  static \u0275fac = function MatStepContent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatStepContent)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatStepContent,
    selectors: [["ng-template", "matStepContent", ""]]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatStepContent, [{
    type: Directive,
    args: [{
      selector: "ng-template[matStepContent]"
    }]
  }], null, null);
})();
var MatStep = class _MatStep extends CdkStep {
  _errorStateMatcher = inject(ErrorStateMatcher, {
    skipSelf: true
  });
  _viewContainerRef = inject(ViewContainerRef);
  _isSelected = Subscription.EMPTY;
  stepLabel = void 0;
  color;
  _lazyContent;
  _portal;
  ngAfterContentInit() {
    this._isSelected = this._stepper.steps.changes.pipe(switchMap(() => {
      return this._stepper.selectionChange.pipe(map((event) => event.selectedStep === this), startWith(this._stepper.selected === this));
    })).subscribe((isSelected) => {
      if (isSelected && this._lazyContent && !this._portal) {
        this._portal = new TemplatePortal(this._lazyContent._template, this._viewContainerRef);
      }
    });
  }
  ngOnDestroy() {
    this._isSelected.unsubscribe();
  }
  isErrorState(control, form) {
    const originalErrorState = this._errorStateMatcher.isErrorState(control, form);
    const customErrorState = !!(control && control.invalid && this.interacted);
    return originalErrorState || customErrorState;
  }
  isSignalErrorState(field) {
    const originalErrorState = this._errorStateMatcher.isSignalErrorState?.(field) ?? false;
    const customErrorState = !!(field && field().invalid() && this.interacted);
    return originalErrorState || customErrorState;
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275MatStep_BaseFactory = void 0;
    return function MatStep_Factory(__ngFactoryType__) {
      return (\u0275MatStep_BaseFactory || (\u0275MatStep_BaseFactory = \u0275\u0275getInheritedFactory(_MatStep)))(__ngFactoryType__ || _MatStep);
    };
  })();
  static \u0275cmp = (function() {
    const _c0 = ["*"];
    function MatStep_ng_template_0_ng_template_1_Template(rf, ctx) {
    }
    function MatStep_ng_template_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projection(0);
        \u0275\u0275template(1, MatStep_ng_template_0_ng_template_1_Template, 0, 0, "ng-template", 0);
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext();
        \u0275\u0275advance();
        \u0275\u0275property("cdkPortalOutlet", ctx_r0._portal);
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _MatStep,
      selectors: [["mat-step"]],
      contentQueries: function MatStep_ContentQueries(rf, ctx, dirIndex) {
        if (rf & 1) {
          \u0275\u0275contentQuery(dirIndex, MatStepLabel, 5)(dirIndex, MatStepContent, 5);
        }
        if (rf & 2) {
          let _t = void 0;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.stepLabel = _t.first);
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._lazyContent = _t.first);
        }
      },
      hostAttrs: ["hidden", ""],
      inputs: {
        color: "color"
      },
      exportAs: ["matStep"],
      features: [\u0275\u0275ProvidersFeature([{
        provide: ErrorStateMatcher,
        useExisting: _MatStep
      }, {
        provide: CdkStep,
        useExisting: _MatStep
      }]), \u0275\u0275InheritDefinitionFeature],
      ngContentSelectors: _c0,
      decls: 1,
      vars: 0,
      consts: [[3, "cdkPortalOutlet"]],
      template: function MatStep_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275template(0, MatStep_ng_template_0_Template, 2, 1, "ng-template");
        }
      },
      dependencies: [CdkPortalOutlet],
      encapsulation: 2
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatStep, [{
    type: Component,
    args: [{
      selector: "mat-step",
      providers: [{
        provide: ErrorStateMatcher,
        useExisting: MatStep
      }, {
        provide: CdkStep,
        useExisting: MatStep
      }],
      encapsulation: ViewEncapsulation.None,
      exportAs: "matStep",
      imports: [CdkPortalOutlet],
      host: {
        "hidden": ""
      },
      template: '<ng-template>\n  <ng-content></ng-content>\n  <ng-template [cdkPortalOutlet]="_portal"></ng-template>\n</ng-template>\n'
    }]
  }], null, {
    stepLabel: [{
      type: ContentChild,
      args: [MatStepLabel]
    }],
    color: [{
      type: Input
    }],
    _lazyContent: [{
      type: ContentChild,
      args: [MatStepContent, {
        static: false
      }]
    }]
  });
})();
var MatStepper = class _MatStepper extends CdkStepper {
  _ngZone = inject(NgZone);
  _renderer = inject(Renderer2);
  _animationsDisabled = _animationsDisabled();
  _cleanupTransition;
  _isAnimating = signal(false, ...ngDevMode ? [{
    debugName: "_isAnimating"
  }] : []);
  _stepHeader = void 0;
  _animatedContainers;
  _steps = void 0;
  steps = new QueryList();
  _icons;
  animationDone = new EventEmitter();
  disableRipple = false;
  color;
  labelPosition = "end";
  headerPosition = "top";
  ariaLabel = null;
  headerPrefix = input(null, ...ngDevMode ? [{
    debugName: "headerPrefix"
  }] : []);
  _iconOverrides = {};
  get animationDuration() {
    return this._animationDuration;
  }
  set animationDuration(value) {
    if (/^[0-9]+(?:\.[0-9]+)?$/.test(value)) {
      this._animationDuration = value + "ms";
    } else if (/^[0-9]+(?:\.[0-9]+)?(?:ms|s)$/.test(value)) {
      this._animationDuration = value;
    } else {
      this._animationDuration = "";
    }
  }
  _animationDuration = "";
  _isServer = !inject(Platform).isBrowser;
  constructor() {
    super();
    const elementRef = inject(ElementRef);
    const nodeName = elementRef.nativeElement.nodeName.toLowerCase();
    this.orientation = nodeName === "mat-vertical-stepper" ? "vertical" : "horizontal";
  }
  ngAfterContentInit() {
    super.ngAfterContentInit();
    this._icons.forEach(({
      name,
      templateRef
    }) => this._iconOverrides[name] = templateRef);
    this.steps.changes.pipe(takeUntil(this._destroyed)).subscribe(() => this._stateChanged());
    this.selectedIndexChange.pipe(takeUntil(this._destroyed)).subscribe(() => {
      const duration = this._getAnimationDuration();
      if (duration === "0ms" || duration === "0s") {
        this._onAnimationDone();
      } else {
        this._isAnimating.set(true);
      }
    });
    this._ngZone.runOutsideAngular(() => {
      if (!this._animationsDisabled) {
        setTimeout(() => {
          this._elementRef.nativeElement.classList.add("mat-stepper-animations-enabled");
          this._cleanupTransition = this._renderer.listen(this._elementRef.nativeElement, "transitionend", this._handleTransitionend);
        }, 200);
      }
    });
  }
  ngAfterViewInit() {
    super.ngAfterViewInit();
    if (typeof queueMicrotask === "function") {
      let hasEmittedInitial = false;
      this._animatedContainers.changes.pipe(startWith(null), takeUntil(this._destroyed)).subscribe(() => queueMicrotask(() => {
        if (!hasEmittedInitial) {
          hasEmittedInitial = true;
          this.animationDone.emit();
        }
        this._stateChanged();
      }));
    }
  }
  ngOnDestroy() {
    super.ngOnDestroy();
    this._cleanupTransition?.();
  }
  _getAnimationDuration() {
    if (this._animationsDisabled) {
      return "0ms";
    }
    if (this.animationDuration) {
      return this.animationDuration;
    }
    return this.orientation === "horizontal" ? "500ms" : "225ms";
  }
  _handleTransitionend = (event) => {
    const target = event.target;
    if (!target) {
      return;
    }
    const isHorizontalActiveElement = this.orientation === "horizontal" && event.propertyName === "transform" && target.classList.contains("mat-horizontal-stepper-content-current");
    const isVerticalActiveElement = this.orientation === "vertical" && event.propertyName === "grid-template-rows" && target.classList.contains("mat-vertical-content-container-active");
    const shouldEmit = (isHorizontalActiveElement || isVerticalActiveElement) && this._animatedContainers.find((ref) => ref.nativeElement === target);
    if (shouldEmit) {
      this._onAnimationDone();
    }
  };
  _onAnimationDone() {
    this._isAnimating.set(false);
    this.animationDone.emit();
  }
  static \u0275fac = function MatStepper_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatStepper)();
  };
  static \u0275cmp = (function() {
    const _c0 = ["animatedContainer"];
    const _c1 = ["*"];
    const _c2 = (a0) => ({
      steps: a0
    });
    const _c3 = (a0) => ({
      step: a0
    });
    function MatStepper_Conditional_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projection(0);
      }
    }
    function MatStepper_Case_1_Conditional_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 5);
        \u0275\u0275elementContainer(1, 9)(2, 6);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext(2);
        const horizontalStepsTemplate_r2 = \u0275\u0275reference(6);
        \u0275\u0275advance();
        \u0275\u0275property("ngTemplateOutlet", ctx_r0.headerPrefix());
        \u0275\u0275advance();
        \u0275\u0275property("ngTemplateOutlet", horizontalStepsTemplate_r2)("ngTemplateOutletContext", \u0275\u0275pureFunction1(3, _c2, ctx_r0.steps));
      }
    }
    function MatStepper_Case_1_Conditional_2_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementContainer(0, 6);
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext(2);
        const horizontalStepsTemplate_r2 = \u0275\u0275reference(6);
        \u0275\u0275property("ngTemplateOutlet", horizontalStepsTemplate_r2)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c2, ctx_r0.steps));
      }
    }
    function MatStepper_Case_1_For_5_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 10, 2);
        \u0275\u0275elementContainer(2, 9);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const step_r3 = ctx.$implicit;
        const $index_r4 = ctx.$index;
        const ctx_r0 = \u0275\u0275nextContext(2);
        \u0275\u0275classMap("mat-horizontal-stepper-content-" + ctx_r0._getAnimationDirection($index_r4));
        \u0275\u0275property("id", ctx_r0._getStepContentId($index_r4));
        \u0275\u0275attribute("aria-labelledby", ctx_r0._getStepLabelId($index_r4))("inert", ctx_r0.selectedIndex === $index_r4 ? null : "");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngTemplateOutlet", step_r3.content);
      }
    }
    function MatStepper_Case_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 3);
        \u0275\u0275conditionalCreate(1, MatStepper_Case_1_Conditional_1_Template, 3, 5, "div", 5)(2, MatStepper_Case_1_Conditional_2_Template, 1, 4, "ng-container", 6);
        \u0275\u0275elementStart(3, "div", 7);
        \u0275\u0275repeaterCreate(4, MatStepper_Case_1_For_5_Template, 3, 6, "div", 8, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext();
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx_r0.headerPrefix() ? 1 : 2);
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx_r0.steps);
      }
    }
    function MatStepper_Case_2_Conditional_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementContainer(0, 9);
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext(2);
        \u0275\u0275property("ngTemplateOutlet", ctx_r0.headerPrefix());
      }
    }
    function MatStepper_Case_2_For_3_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 11);
        \u0275\u0275elementContainer(1, 6);
        \u0275\u0275elementStart(2, "div", 12, 2)(4, "div", 13)(5, "div", 14);
        \u0275\u0275elementContainer(6, 9);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        const step_r5 = ctx.$implicit;
        const $index_r6 = ctx.$index;
        const \u0275$index_29_r7 = ctx.$index;
        const \u0275$count_29_r8 = ctx.$count;
        const ctx_r0 = \u0275\u0275nextContext(2);
        const stepTemplate_r9 = \u0275\u0275reference(4);
        \u0275\u0275advance();
        \u0275\u0275property("ngTemplateOutlet", stepTemplate_r9)("ngTemplateOutletContext", \u0275\u0275pureFunction1(11, _c3, step_r5));
        \u0275\u0275advance();
        \u0275\u0275classProp("mat-stepper-vertical-line", !(\u0275$index_29_r7 === \u0275$count_29_r8 - 1))("mat-vertical-content-container-active", ctx_r0.selectedIndex === $index_r6);
        \u0275\u0275attribute("inert", ctx_r0.selectedIndex === $index_r6 ? null : "")("aria-label", ctx_r0.ariaLabel);
        \u0275\u0275advance(2);
        \u0275\u0275property("id", ctx_r0._getStepContentId($index_r6));
        \u0275\u0275attribute("aria-labelledby", ctx_r0._getStepLabelId($index_r6));
        \u0275\u0275advance(2);
        \u0275\u0275property("ngTemplateOutlet", step_r5.content);
      }
    }
    function MatStepper_Case_2_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 4);
        \u0275\u0275conditionalCreate(1, MatStepper_Case_2_Conditional_1_Template, 1, 1, "ng-container", 9);
        \u0275\u0275repeaterCreate(2, MatStepper_Case_2_For_3_Template, 7, 13, "div", 11, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext();
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx_r0.headerPrefix() ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx_r0.steps);
      }
    }
    function MatStepper_ng_template_3_Template(rf, ctx) {
      if (rf & 1) {
        const _r10 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "mat-step-header", 15);
        \u0275\u0275listener("click", function MatStepper_ng_template_3_Template_mat_step_header_click_0_listener() {
          const step_r11 = \u0275\u0275restoreView(_r10).step;
          return \u0275\u0275resetView(step_r11.select());
        })("keydown", function MatStepper_ng_template_3_Template_mat_step_header_keydown_0_listener($event) {
          \u0275\u0275restoreView(_r10);
          const ctx_r0 = \u0275\u0275nextContext();
          return \u0275\u0275resetView(ctx_r0._onKeydown($event));
        });
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const step_r11 = ctx.step;
        const ctx_r0 = \u0275\u0275nextContext();
        \u0275\u0275classProp("mat-horizontal-stepper-header", ctx_r0.orientation === "horizontal")("mat-vertical-stepper-header", ctx_r0.orientation === "vertical");
        \u0275\u0275property("tabIndex", ctx_r0._getFocusIndex() === step_r11.index() ? 0 : -1)("id", ctx_r0._getStepLabelId(step_r11.index()))("index", step_r11.index())("state", step_r11.indicatorType())("label", step_r11.stepLabel || step_r11.label)("selected", step_r11.isSelected())("active", step_r11.isNavigable())("optional", step_r11.optional)("errorMessage", step_r11.errorMessage)("iconOverrides", ctx_r0._iconOverrides)("disableRipple", ctx_r0.disableRipple || !step_r11.isNavigable())("color", step_r11.color || ctx_r0.color);
        \u0275\u0275attribute("role", ctx_r0.orientation === "horizontal" ? "tab" : "button")("aria-posinset", ctx_r0.orientation === "horizontal" ? step_r11.index() + 1 : null)("aria-setsize", ctx_r0.orientation === "horizontal" ? ctx_r0.steps.length : null)("aria-selected", ctx_r0.orientation === "horizontal" ? step_r11.isSelected() : null)("aria-current", ctx_r0.orientation === "vertical" && step_r11.isSelected() ? "step" : null)("aria-disabled", ctx_r0.orientation === "vertical" && step_r11.isSelected() ? "true" : null)("aria-expanded", ctx_r0.orientation === "vertical" ? step_r11.isSelected() : null)("aria-controls", ctx_r0._getStepContentId(step_r11.index()))("aria-label", step_r11.ariaLabel || null)("aria-labelledby", !step_r11.ariaLabel && step_r11.ariaLabelledby ? step_r11.ariaLabelledby : null)("aria-disabled", step_r11.isNavigable() ? null : true);
      }
    }
    function MatStepper_ng_template_5_For_2_Conditional_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "div", 17);
      }
    }
    function MatStepper_ng_template_5_For_2_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementContainer(0, 6);
        \u0275\u0275conditionalCreate(1, MatStepper_ng_template_5_For_2_Conditional_1_Template, 1, 0, "div", 17);
      }
      if (rf & 2) {
        const step_r12 = ctx.$implicit;
        const \u0275$index_50_r13 = ctx.$index;
        const \u0275$count_50_r14 = ctx.$count;
        \u0275\u0275nextContext(2);
        const stepTemplate_r9 = \u0275\u0275reference(4);
        \u0275\u0275property("ngTemplateOutlet", stepTemplate_r9)("ngTemplateOutletContext", \u0275\u0275pureFunction1(3, _c3, step_r12));
        \u0275\u0275advance();
        \u0275\u0275conditional(!(\u0275$index_50_r13 === \u0275$count_50_r14 - 1) ? 1 : -1);
      }
    }
    function MatStepper_ng_template_5_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 16);
        \u0275\u0275repeaterCreate(1, MatStepper_ng_template_5_For_2_Template, 2, 5, null, null, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const steps_r15 = ctx.steps;
        const ctx_r0 = \u0275\u0275nextContext();
        \u0275\u0275attribute("aria-label", ctx_r0.ariaLabel);
        \u0275\u0275advance();
        \u0275\u0275repeater(steps_r15);
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _MatStepper,
      selectors: [["mat-stepper"], ["mat-vertical-stepper"], ["mat-horizontal-stepper"], ["", "matStepper", ""]],
      contentQueries: function MatStepper_ContentQueries(rf, ctx, dirIndex) {
        if (rf & 1) {
          \u0275\u0275contentQuery(dirIndex, MatStep, 5)(dirIndex, MatStepperIcon, 5);
        }
        if (rf & 2) {
          let _t = void 0;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._steps = _t);
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._icons = _t);
        }
      },
      viewQuery: function MatStepper_Query(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275viewQuery(MatStepHeader, 5)(_c0, 5);
        }
        if (rf & 2) {
          let _t = void 0;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._stepHeader = _t);
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._animatedContainers = _t);
        }
      },
      hostVars: 14,
      hostBindings: function MatStepper_HostBindings(rf, ctx) {
        if (rf & 2) {
          \u0275\u0275styleProp("--%NS%mat-stepper-animation-duration", ctx._getAnimationDuration());
          \u0275\u0275classProp("mat-stepper-horizontal", ctx.orientation === "horizontal")("mat-stepper-vertical", ctx.orientation === "vertical")("mat-stepper-label-position-end", ctx.orientation === "horizontal" && ctx.labelPosition == "end")("mat-stepper-label-position-bottom", ctx.orientation === "horizontal" && ctx.labelPosition == "bottom")("mat-stepper-header-position-bottom", ctx.headerPosition === "bottom")("mat-stepper-animating", ctx._isAnimating());
        }
      },
      inputs: {
        disableRipple: "disableRipple",
        color: "color",
        labelPosition: "labelPosition",
        headerPosition: "headerPosition",
        ariaLabel: [0, "aria-label", "ariaLabel"],
        headerPrefix: [1, "headerPrefix"],
        animationDuration: "animationDuration"
      },
      outputs: {
        animationDone: "animationDone"
      },
      exportAs: ["matStepper", "matVerticalStepper", "matHorizontalStepper"],
      features: [\u0275\u0275ProvidersFeature([{
        provide: CdkStepper,
        useExisting: _MatStepper
      }]), \u0275\u0275InheritDefinitionFeature],
      ngContentSelectors: _c1,
      decls: 7,
      vars: 2,
      consts: [["stepTemplate", ""], ["horizontalStepsTemplate", ""], ["animatedContainer", ""], [1, "mat-horizontal-stepper-wrapper"], [1, "mat-vertical-stepper-wrapper"], [1, "mat-horizontal-stepper-header-wrapper"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "mat-horizontal-content-container"], ["role", "tabpanel", 1, "mat-horizontal-stepper-content", 3, "id", "class"], [3, "ngTemplateOutlet"], ["role", "tabpanel", 1, "mat-horizontal-stepper-content", 3, "id"], [1, "mat-step"], [1, "mat-vertical-content-container"], ["role", "region", 1, "mat-vertical-stepper-content", 3, "id"], [1, "mat-vertical-content"], [3, "click", "keydown", "tabIndex", "id", "index", "state", "label", "selected", "active", "optional", "errorMessage", "iconOverrides", "disableRipple", "color"], ["aria-orientation", "horizontal", "role", "tablist", 1, "mat-horizontal-stepper-header-container"], [1, "mat-stepper-horizontal-line"]],
      template: function MatStepper_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275conditionalCreate(0, MatStepper_Conditional_0_Template, 1, 0);
          \u0275\u0275conditionalCreate(1, MatStepper_Case_1_Template, 6, 1, "div", 3)(2, MatStepper_Case_2_Template, 4, 1, "div", 4);
          \u0275\u0275template(3, MatStepper_ng_template_3_Template, 1, 27, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(5, MatStepper_ng_template_5_Template, 3, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
        }
        if (rf & 2) {
          let tmp_3_0 = void 0;
          \u0275\u0275conditional(ctx._isServer ? 0 : -1);
          \u0275\u0275advance();
          \u0275\u0275conditional((tmp_3_0 = ctx.orientation) === "horizontal" ? 1 : tmp_3_0 === "vertical" ? 2 : -1);
        }
      },
      dependencies: [NgTemplateOutlet, MatStepHeader],
      styles: ['.mat-stepper-vertical,\n.mat-stepper-horizontal {\n  display: block;\n  font-family: var(--%NS%mat-stepper-container-text-font, var(--%NS%mat-sys-body-medium-font));\n  background: var(--%NS%mat-stepper-container-color, var(--%NS%mat-sys-surface));\n}\n\n.mat-horizontal-stepper-header-wrapper {\n  align-items: center;\n  display: flex;\n}\n\n.mat-horizontal-stepper-header-container {\n  white-space: nowrap;\n  display: flex;\n  align-items: center;\n  flex-grow: 1;\n}\n.mat-stepper-label-position-bottom .mat-horizontal-stepper-header-container {\n  align-items: flex-start;\n}\n.mat-stepper-header-position-bottom .mat-horizontal-stepper-header-container {\n  order: 1;\n}\n\n.mat-stepper-horizontal-line {\n  border-top-width: 1px;\n  border-top-style: solid;\n  flex: auto;\n  height: 0;\n  margin: 0 -16px;\n  min-width: 32px;\n  border-top-color: var(--%NS%mat-stepper-line-color, var(--%NS%mat-sys-outline));\n}\n.mat-stepper-label-position-bottom .mat-stepper-horizontal-line {\n  margin: 0;\n  min-width: 0;\n  position: relative;\n  top: calc(calc((var(--%NS%mat-stepper-header-height, 72px) - 24px) / 2) + 12px);\n}\n\n.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::before, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::before, .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::after, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::after {\n  border-top-width: 1px;\n  border-top-style: solid;\n  content: "";\n  display: inline-block;\n  height: 0;\n  position: absolute;\n  width: calc(50% - 20px);\n}\n\n.mat-horizontal-stepper-header {\n  display: flex;\n  overflow: hidden;\n  align-items: center;\n  padding: 0 24px;\n  height: var(--%NS%mat-stepper-header-height, 72px);\n}\n.mat-horizontal-stepper-header .mat-step-icon {\n  margin-right: 8px;\n  flex: none;\n}\n[dir=rtl] .mat-horizontal-stepper-header .mat-step-icon {\n  margin-right: 0;\n  margin-left: 8px;\n}\n.mat-horizontal-stepper-header.mat-step-header-empty-label .mat-step-icon {\n  margin: 0;\n}\n.mat-horizontal-stepper-header::before, .mat-horizontal-stepper-header::after {\n  border-top-color: var(--%NS%mat-stepper-line-color, var(--%NS%mat-sys-outline));\n}\n.mat-stepper-label-position-bottom .mat-horizontal-stepper-header {\n  padding: calc((var(--%NS%mat-stepper-header-height, 72px) - 24px) / 2) 24px;\n}\n.mat-stepper-label-position-bottom .mat-horizontal-stepper-header::before, .mat-stepper-label-position-bottom .mat-horizontal-stepper-header::after {\n  top: calc(calc((var(--%NS%mat-stepper-header-height, 72px) - 24px) / 2) + 12px);\n}\n.mat-stepper-label-position-bottom .mat-horizontal-stepper-header {\n  box-sizing: border-box;\n  flex-direction: column;\n  height: auto;\n}\n.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::after, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::after {\n  right: 0;\n}\n.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::before, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::before {\n  left: 0;\n}\n[dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:last-child::before, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:first-child::after {\n  display: none;\n}\n.mat-stepper-label-position-bottom .mat-horizontal-stepper-header .mat-step-icon {\n  margin-right: 0;\n  margin-left: 0;\n}\n.mat-stepper-label-position-bottom .mat-horizontal-stepper-header .mat-step-label {\n  padding: 16px 0 0 0;\n  text-align: center;\n  width: 100%;\n}\n\n.mat-vertical-stepper-header {\n  display: flex;\n  align-items: center;\n  height: 24px;\n  padding: calc((var(--%NS%mat-stepper-header-height, 72px) - 24px) / 2) 24px;\n}\n.mat-vertical-stepper-header .mat-step-icon {\n  margin-right: 12px;\n}\n[dir=rtl] .mat-vertical-stepper-header .mat-step-icon {\n  margin-right: 0;\n  margin-left: 12px;\n}\n\n.mat-horizontal-stepper-wrapper {\n  display: flex;\n  flex-direction: column;\n}\n\n.mat-horizontal-stepper-content {\n  visibility: hidden;\n  overflow: hidden;\n  outline: 0;\n  height: 0;\n}\n.mat-stepper-animations-enabled .mat-horizontal-stepper-content {\n  transition: transform var(--%NS%mat-stepper-animation-duration, 0) cubic-bezier(0.35, 0, 0.25, 1);\n}\n.mat-horizontal-stepper-content.mat-horizontal-stepper-content-previous {\n  transform: translate3d(-100%, 0, 0);\n}\n.mat-horizontal-stepper-content.mat-horizontal-stepper-content-next {\n  transform: translate3d(100%, 0, 0);\n}\n.mat-horizontal-stepper-content.mat-horizontal-stepper-content-current {\n  visibility: visible;\n  transform: none;\n  height: auto;\n}\n.mat-stepper-horizontal:not(.mat-stepper-animating) .mat-horizontal-stepper-content.mat-horizontal-stepper-content-current {\n  overflow: visible;\n}\n\n.mat-horizontal-content-container {\n  overflow: hidden;\n  padding: 0 24px 24px 24px;\n}\n@media (forced-colors: active) {\n  .mat-horizontal-content-container {\n    outline: solid 1px;\n  }\n}\n.mat-stepper-header-position-bottom .mat-horizontal-content-container {\n  padding: 24px 24px 0 24px;\n}\n\n.mat-vertical-content-container {\n  display: grid;\n  grid-template-rows: 0fr;\n  grid-template-columns: 100%;\n  margin-left: 36px;\n  border: 0;\n  position: relative;\n}\n.mat-stepper-animations-enabled .mat-vertical-content-container {\n  transition: grid-template-rows var(--%NS%mat-stepper-animation-duration, 0) cubic-bezier(0.4, 0, 0.2, 1);\n}\n.mat-vertical-content-container.mat-vertical-content-container-active {\n  grid-template-rows: 1fr;\n}\n.mat-step:last-child .mat-vertical-content-container {\n  border: none;\n}\n@media (forced-colors: active) {\n  .mat-vertical-content-container {\n    outline: solid 1px;\n  }\n}\n[dir=rtl] .mat-vertical-content-container {\n  margin-left: 0;\n  margin-right: 36px;\n}\n@supports not (grid-template-rows: 0fr) {\n  .mat-vertical-content-container {\n    height: 0;\n  }\n  .mat-vertical-content-container.mat-vertical-content-container-active {\n    height: auto;\n  }\n}\n\n.mat-stepper-vertical-line::before {\n  content: "";\n  position: absolute;\n  left: 0;\n  border-left-width: 1px;\n  border-left-style: solid;\n  border-left-color: var(--%NS%mat-stepper-line-color, var(--%NS%mat-sys-outline));\n  top: calc(8px - calc((var(--%NS%mat-stepper-header-height, 72px) - 24px) / 2));\n  bottom: calc(8px - calc((var(--%NS%mat-stepper-header-height, 72px) - 24px) / 2));\n}\n[dir=rtl] .mat-stepper-vertical-line::before {\n  left: auto;\n  right: 0;\n}\n\n.mat-vertical-stepper-content {\n  overflow: hidden;\n  outline: 0;\n  visibility: hidden;\n}\n.mat-stepper-animations-enabled .mat-vertical-stepper-content {\n  transition: visibility var(--%NS%mat-stepper-animation-duration, 0) linear;\n}\n.mat-vertical-content-container-active > .mat-vertical-stepper-content {\n  visibility: visible;\n}\n\n.mat-vertical-content {\n  padding: 0 24px 24px 24px;\n}\n'],
      encapsulation: 2
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatStepper, [{
    type: Component,
    args: [{
      selector: "mat-stepper, mat-vertical-stepper, mat-horizontal-stepper, [matStepper]",
      exportAs: "matStepper, matVerticalStepper, matHorizontalStepper",
      host: {
        "[class.mat-stepper-horizontal]": 'orientation === "horizontal"',
        "[class.mat-stepper-vertical]": 'orientation === "vertical"',
        "[class.mat-stepper-label-position-end]": 'orientation === "horizontal" && labelPosition == "end"',
        "[class.mat-stepper-label-position-bottom]": 'orientation === "horizontal" && labelPosition == "bottom"',
        "[class.mat-stepper-header-position-bottom]": 'headerPosition === "bottom"',
        "[class.mat-stepper-animating]": "_isAnimating()",
        "[style.--mat-stepper-animation-duration]": "_getAnimationDuration()"
      },
      providers: [{
        provide: CdkStepper,
        useExisting: MatStepper
      }],
      encapsulation: ViewEncapsulation.None,
      imports: [NgTemplateOutlet, MatStepHeader],
      template: `<!--
  We need to project the content somewhere to avoid hydration errors. Some observations:
  1. This is only necessary on the server.
  2. We get a hydration error if there aren't any nodes after the \`ng-content\`.
  3. We get a hydration error if \`ng-content\` is wrapped in another element.
-->
@if (_isServer) {
  <ng-content/>
}

@switch (orientation) {
  @case ('horizontal') {
    <div class="mat-horizontal-stepper-wrapper">
      @if (headerPrefix()) {
        <div class="mat-horizontal-stepper-header-wrapper">
          <ng-container [ngTemplateOutlet]="headerPrefix()"/>
          <ng-container [ngTemplateOutlet]="horizontalStepsTemplate"
            [ngTemplateOutletContext]="{steps}"/>
        </div>
      } @else {
        <ng-container [ngTemplateOutlet]="horizontalStepsTemplate"
          [ngTemplateOutletContext]="{steps}"/>
      }

      <div class="mat-horizontal-content-container">
        @for (step of steps; track step) {
          <div
            #animatedContainer
            class="mat-horizontal-stepper-content"
            role="tabpanel"
            [id]="_getStepContentId($index)"
            [attr.aria-labelledby]="_getStepLabelId($index)"
            [class]="'mat-horizontal-stepper-content-' + _getAnimationDirection($index)"
            [attr.inert]="selectedIndex === $index ? null : ''">
            <ng-container [ngTemplateOutlet]="step.content"/>
          </div>
        }
      </div>
    </div>
  }

  @case ('vertical') {
    <div class="mat-vertical-stepper-wrapper">
      @if (headerPrefix()) {
        <ng-container [ngTemplateOutlet]="headerPrefix()"/>
      }

      @for (step of steps; track step) {
        <div class="mat-step">
          <ng-container
            [ngTemplateOutlet]="stepTemplate"
            [ngTemplateOutletContext]="{step}"/>
          <div
            #animatedContainer
            class="mat-vertical-content-container"
            [class.mat-stepper-vertical-line]="!$last"
            [class.mat-vertical-content-container-active]="selectedIndex === $index"
            [attr.inert]="selectedIndex === $index ? null : ''"
            [attr.aria-label]="ariaLabel">
            <div
              class="mat-vertical-stepper-content"
              role="region"
              [id]="_getStepContentId($index)"
              [attr.aria-labelledby]="_getStepLabelId($index)">
              <div class="mat-vertical-content">
                <ng-container [ngTemplateOutlet]="step.content"/>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  }
}

<!-- Common step templating -->
<ng-template let-step="step" #stepTemplate>
  <mat-step-header
    [class.mat-horizontal-stepper-header]="orientation === 'horizontal'"
    [class.mat-vertical-stepper-header]="orientation === 'vertical'"
    (click)="step.select()"
    (keydown)="_onKeydown($event)"
    [tabIndex]="_getFocusIndex() === step.index() ? 0 : -1"
    [id]="_getStepLabelId(step.index())"
    [attr.role]="orientation === 'horizontal' ? 'tab' : 'button'"
    [attr.aria-posinset]="orientation === 'horizontal' ? step.index() + 1 : null"
    [attr.aria-setsize]="orientation === 'horizontal' ? steps.length : null"
    [attr.aria-selected]="orientation === 'horizontal' ? step.isSelected() : null"
    [attr.aria-current]="orientation === 'vertical' && step.isSelected() ? 'step' : null"
    [attr.aria-disabled]="orientation === 'vertical' && step.isSelected() ? 'true' : null"
    [attr.aria-expanded]="orientation === 'vertical' ? step.isSelected() : null"
    [attr.aria-controls]="_getStepContentId(step.index())"
    [attr.aria-label]="step.ariaLabel || null"
    [attr.aria-labelledby]="(!step.ariaLabel && step.ariaLabelledby) ? step.ariaLabelledby : null"
    [attr.aria-disabled]="step.isNavigable() ? null : true"
    [index]="step.index()"
    [state]="step.indicatorType()"
    [label]="step.stepLabel || step.label"
    [selected]="step.isSelected()"
    [active]="step.isNavigable()"
    [optional]="step.optional"
    [errorMessage]="step.errorMessage"
    [iconOverrides]="_iconOverrides"
    [disableRipple]="disableRipple || !step.isNavigable()"
    [color]="step.color || color"/>
</ng-template>

<ng-template #horizontalStepsTemplate let-steps="steps">
  <div
    aria-orientation="horizontal"
    class="mat-horizontal-stepper-header-container"
    role="tablist"
    [attr.aria-label]="ariaLabel">
    @for (step of steps; track step) {
      <ng-container
        [ngTemplateOutlet]="stepTemplate"
        [ngTemplateOutletContext]="{step}"/>
      @if (!$last) {
        <div class="mat-stepper-horizontal-line"></div>
      }
    }
  </div>
</ng-template>
`,
      styles: ['.mat-stepper-vertical,\n.mat-stepper-horizontal {\n  display: block;\n  font-family: var(--mat-stepper-container-text-font, var(--mat-sys-body-medium-font));\n  background: var(--mat-stepper-container-color, var(--mat-sys-surface));\n}\n\n.mat-horizontal-stepper-header-wrapper {\n  align-items: center;\n  display: flex;\n}\n\n.mat-horizontal-stepper-header-container {\n  white-space: nowrap;\n  display: flex;\n  align-items: center;\n  flex-grow: 1;\n}\n.mat-stepper-label-position-bottom .mat-horizontal-stepper-header-container {\n  align-items: flex-start;\n}\n.mat-stepper-header-position-bottom .mat-horizontal-stepper-header-container {\n  order: 1;\n}\n\n.mat-stepper-horizontal-line {\n  border-top-width: 1px;\n  border-top-style: solid;\n  flex: auto;\n  height: 0;\n  margin: 0 -16px;\n  min-width: 32px;\n  border-top-color: var(--mat-stepper-line-color, var(--mat-sys-outline));\n}\n.mat-stepper-label-position-bottom .mat-stepper-horizontal-line {\n  margin: 0;\n  min-width: 0;\n  position: relative;\n  top: calc(calc((var(--mat-stepper-header-height, 72px) - 24px) / 2) + 12px);\n}\n\n.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::before, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::before, .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::after, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::after {\n  border-top-width: 1px;\n  border-top-style: solid;\n  content: "";\n  display: inline-block;\n  height: 0;\n  position: absolute;\n  width: calc(50% - 20px);\n}\n\n.mat-horizontal-stepper-header {\n  display: flex;\n  overflow: hidden;\n  align-items: center;\n  padding: 0 24px;\n  height: var(--mat-stepper-header-height, 72px);\n}\n.mat-horizontal-stepper-header .mat-step-icon {\n  margin-right: 8px;\n  flex: none;\n}\n[dir=rtl] .mat-horizontal-stepper-header .mat-step-icon {\n  margin-right: 0;\n  margin-left: 8px;\n}\n.mat-horizontal-stepper-header.mat-step-header-empty-label .mat-step-icon {\n  margin: 0;\n}\n.mat-horizontal-stepper-header::before, .mat-horizontal-stepper-header::after {\n  border-top-color: var(--mat-stepper-line-color, var(--mat-sys-outline));\n}\n.mat-stepper-label-position-bottom .mat-horizontal-stepper-header {\n  padding: calc((var(--mat-stepper-header-height, 72px) - 24px) / 2) 24px;\n}\n.mat-stepper-label-position-bottom .mat-horizontal-stepper-header::before, .mat-stepper-label-position-bottom .mat-horizontal-stepper-header::after {\n  top: calc(calc((var(--mat-stepper-header-height, 72px) - 24px) / 2) + 12px);\n}\n.mat-stepper-label-position-bottom .mat-horizontal-stepper-header {\n  box-sizing: border-box;\n  flex-direction: column;\n  height: auto;\n}\n.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::after, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::after {\n  right: 0;\n}\n.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::before, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::before {\n  left: 0;\n}\n[dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:last-child::before, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:first-child::after {\n  display: none;\n}\n.mat-stepper-label-position-bottom .mat-horizontal-stepper-header .mat-step-icon {\n  margin-right: 0;\n  margin-left: 0;\n}\n.mat-stepper-label-position-bottom .mat-horizontal-stepper-header .mat-step-label {\n  padding: 16px 0 0 0;\n  text-align: center;\n  width: 100%;\n}\n\n.mat-vertical-stepper-header {\n  display: flex;\n  align-items: center;\n  height: 24px;\n  padding: calc((var(--mat-stepper-header-height, 72px) - 24px) / 2) 24px;\n}\n.mat-vertical-stepper-header .mat-step-icon {\n  margin-right: 12px;\n}\n[dir=rtl] .mat-vertical-stepper-header .mat-step-icon {\n  margin-right: 0;\n  margin-left: 12px;\n}\n\n.mat-horizontal-stepper-wrapper {\n  display: flex;\n  flex-direction: column;\n}\n\n.mat-horizontal-stepper-content {\n  visibility: hidden;\n  overflow: hidden;\n  outline: 0;\n  height: 0;\n}\n.mat-stepper-animations-enabled .mat-horizontal-stepper-content {\n  transition: transform var(--mat-stepper-animation-duration, 0) cubic-bezier(0.35, 0, 0.25, 1);\n}\n.mat-horizontal-stepper-content.mat-horizontal-stepper-content-previous {\n  transform: translate3d(-100%, 0, 0);\n}\n.mat-horizontal-stepper-content.mat-horizontal-stepper-content-next {\n  transform: translate3d(100%, 0, 0);\n}\n.mat-horizontal-stepper-content.mat-horizontal-stepper-content-current {\n  visibility: visible;\n  transform: none;\n  height: auto;\n}\n.mat-stepper-horizontal:not(.mat-stepper-animating) .mat-horizontal-stepper-content.mat-horizontal-stepper-content-current {\n  overflow: visible;\n}\n\n.mat-horizontal-content-container {\n  overflow: hidden;\n  padding: 0 24px 24px 24px;\n}\n@media (forced-colors: active) {\n  .mat-horizontal-content-container {\n    outline: solid 1px;\n  }\n}\n.mat-stepper-header-position-bottom .mat-horizontal-content-container {\n  padding: 24px 24px 0 24px;\n}\n\n.mat-vertical-content-container {\n  display: grid;\n  grid-template-rows: 0fr;\n  grid-template-columns: 100%;\n  margin-left: 36px;\n  border: 0;\n  position: relative;\n}\n.mat-stepper-animations-enabled .mat-vertical-content-container {\n  transition: grid-template-rows var(--mat-stepper-animation-duration, 0) cubic-bezier(0.4, 0, 0.2, 1);\n}\n.mat-vertical-content-container.mat-vertical-content-container-active {\n  grid-template-rows: 1fr;\n}\n.mat-step:last-child .mat-vertical-content-container {\n  border: none;\n}\n@media (forced-colors: active) {\n  .mat-vertical-content-container {\n    outline: solid 1px;\n  }\n}\n[dir=rtl] .mat-vertical-content-container {\n  margin-left: 0;\n  margin-right: 36px;\n}\n@supports not (grid-template-rows: 0fr) {\n  .mat-vertical-content-container {\n    height: 0;\n  }\n  .mat-vertical-content-container.mat-vertical-content-container-active {\n    height: auto;\n  }\n}\n\n.mat-stepper-vertical-line::before {\n  content: "";\n  position: absolute;\n  left: 0;\n  border-left-width: 1px;\n  border-left-style: solid;\n  border-left-color: var(--mat-stepper-line-color, var(--mat-sys-outline));\n  top: calc(8px - calc((var(--mat-stepper-header-height, 72px) - 24px) / 2));\n  bottom: calc(8px - calc((var(--mat-stepper-header-height, 72px) - 24px) / 2));\n}\n[dir=rtl] .mat-stepper-vertical-line::before {\n  left: auto;\n  right: 0;\n}\n\n.mat-vertical-stepper-content {\n  overflow: hidden;\n  outline: 0;\n  visibility: hidden;\n}\n.mat-stepper-animations-enabled .mat-vertical-stepper-content {\n  transition: visibility var(--mat-stepper-animation-duration, 0) linear;\n}\n.mat-vertical-content-container-active > .mat-vertical-stepper-content {\n  visibility: visible;\n}\n\n.mat-vertical-content {\n  padding: 0 24px 24px 24px;\n}\n']
    }]
  }], () => [], {
    _stepHeader: [{
      type: ViewChildren,
      args: [MatStepHeader]
    }],
    _animatedContainers: [{
      type: ViewChildren,
      args: ["animatedContainer"]
    }],
    _steps: [{
      type: ContentChildren,
      args: [MatStep, {
        descendants: true
      }]
    }],
    _icons: [{
      type: ContentChildren,
      args: [MatStepperIcon, {
        descendants: true
      }]
    }],
    animationDone: [{
      type: Output
    }],
    disableRipple: [{
      type: Input
    }],
    color: [{
      type: Input
    }],
    labelPosition: [{
      type: Input
    }],
    headerPosition: [{
      type: Input
    }],
    ariaLabel: [{
      type: Input,
      args: ["aria-label"]
    }],
    headerPrefix: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "headerPrefix",
        required: false
      }]
    }],
    animationDuration: [{
      type: Input
    }]
  });
})();
var MatStepperNext = class _MatStepperNext extends CdkStepperNext {
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275MatStepperNext_BaseFactory = void 0;
    return function MatStepperNext_Factory(__ngFactoryType__) {
      return (\u0275MatStepperNext_BaseFactory || (\u0275MatStepperNext_BaseFactory = \u0275\u0275getInheritedFactory(_MatStepperNext)))(__ngFactoryType__ || _MatStepperNext);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatStepperNext,
    selectors: [["button", "matStepperNext", ""]],
    hostAttrs: [1, "mat-stepper-next"],
    hostVars: 1,
    hostBindings: function MatStepperNext_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275domProperty("type", ctx.type);
      }
    },
    features: [\u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatStepperNext, [{
    type: Directive,
    args: [{
      selector: "button[matStepperNext]",
      host: {
        "class": "mat-stepper-next",
        "[type]": "type"
      }
    }]
  }], null, null);
})();
var MatStepperPrevious = class _MatStepperPrevious extends CdkStepperPrevious {
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275MatStepperPrevious_BaseFactory = void 0;
    return function MatStepperPrevious_Factory(__ngFactoryType__) {
      return (\u0275MatStepperPrevious_BaseFactory || (\u0275MatStepperPrevious_BaseFactory = \u0275\u0275getInheritedFactory(_MatStepperPrevious)))(__ngFactoryType__ || _MatStepperPrevious);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatStepperPrevious,
    selectors: [["button", "matStepperPrevious", ""]],
    hostAttrs: [1, "mat-stepper-previous"],
    hostVars: 1,
    hostBindings: function MatStepperPrevious_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275domProperty("type", ctx.type);
      }
    },
    features: [\u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatStepperPrevious, [{
    type: Directive,
    args: [{
      selector: "button[matStepperPrevious]",
      host: {
        "class": "mat-stepper-previous",
        "[type]": "type"
      }
    }]
  }], null, null);
})();
var MatStepperModule = class _MatStepperModule {
  static \u0275fac = function MatStepperModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatStepperModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _MatStepperModule,
    imports: [PortalModule, CdkStepperModule, MatIconModule, MatRippleModule, MatStep, MatStepLabel, MatStepper, MatStepperNext, MatStepperPrevious, MatStepHeader, MatStepperIcon, MatStepContent],
    exports: [BidiModule, MatStep, MatStepLabel, MatStepper, MatStepperNext, MatStepperPrevious, MatStepHeader, MatStepperIcon, MatStepContent]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    providers: [ErrorStateMatcher],
    imports: [PortalModule, CdkStepperModule, MatIconModule, MatRippleModule, MatStepper, MatStepHeader, BidiModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatStepperModule, [{
    type: NgModule,
    args: [{
      imports: [PortalModule, CdkStepperModule, MatIconModule, MatRippleModule, MatStep, MatStepLabel, MatStepper, MatStepperNext, MatStepperPrevious, MatStepHeader, MatStepperIcon, MatStepContent],
      exports: [BidiModule, MatStep, MatStepLabel, MatStepper, MatStepperNext, MatStepperPrevious, MatStepHeader, MatStepperIcon, MatStepContent],
      providers: [ErrorStateMatcher]
    }]
  }], null, null);
})();

// src/app/features/locations/location-new/location-new.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function LocationNewComponent_For_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275listener("click", function LocationNewComponent_For_31_Template_div_click_0_listener() {
      const c_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onSelectClient(c_r3));
    });
    \u0275\u0275elementStart(1, "div", 36)(2, "mat-icon");
    \u0275\u0275text(3, "check_circle");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 37);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 38);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 39)(9, "span", 40);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const c_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classProp("selected", ctx_r3.selectedClient?.id === c_r3.id);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", c_r3.prenom, " ", c_r3.nom);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("CIN : ", c_r3.cin, " \u2022 ", c_r3.telephone);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", "cat-" + c_r3.categorieClient.toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", c_r3.categorieClient, " ");
  }
}
function LocationNewComponent_Conditional_32_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41)(1, "mat-icon");
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div")(4, "strong");
    \u0275\u0275text(5, "Client \xE9ligible :");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate4(" ", ctx_r3.selectedClient.prenom, " ", ctx_r3.selectedClient.nom, " a ", ctx_r3.clientEligibility?.age, " ans et un permis valide jusqu'au ", ctx_r3.selectedClient.dateExpirationPermis, ". ");
  }
}
function LocationNewComponent_Conditional_32_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42)(1, "mat-icon");
    \u0275\u0275text(2, "gpp_bad");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div")(4, "strong");
    \u0275\u0275text(5, "Attention, client in\xE9ligible :");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ctx_r3.clientEligibility?.motif, " ");
  }
}
function LocationNewComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, LocationNewComponent_Conditional_32_Conditional_0_Template, 7, 4, "div", 41)(1, LocationNewComponent_Conditional_32_Conditional_1_Template, 7, 1, "div", 42);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r3.clientEligibility?.eligible ? 0 : 1);
  }
}
function LocationNewComponent_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "strong");
    \u0275\u0275text(2, "Dur\xE9e calcul\xE9e :");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r3.calculatedDays, " jour(s) de location. ");
  }
}
function LocationNewComponent_Conditional_72_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275listener("click", function LocationNewComponent_Conditional_72_For_2_Template_div_click_0_listener() {
      const v_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onSelectVehicle(v_r6));
    });
    \u0275\u0275elementStart(1, "div", 36)(2, "mat-icon");
    \u0275\u0275text(3, "check_circle");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 43);
    \u0275\u0275element(5, "img", 44);
    \u0275\u0275elementStart(6, "div", 45)(7, "div", 46);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 47);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 48);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const v_r6 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r3.selectedVehicule?.id === v_r6.id);
    \u0275\u0275advance(5);
    \u0275\u0275property("src", v_r6.imageUrl)("alt", v_r6.marque);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", v_r6.marque, " ", v_r6.modele);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", v_r6.immatriculation, " \u2022 ", v_r6.carburant);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", v_r6.prixJournalier, " DT / jour");
  }
}
function LocationNewComponent_Conditional_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275repeaterCreate(1, LocationNewComponent_Conditional_72_For_2_Template, 13, 9, "div", 15, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.availableVehicles());
  }
}
function LocationNewComponent_Conditional_73_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "mat-icon");
    \u0275\u0275text(2, "warning");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Aucun v\xE9hicule n'est disponible sur cette plage de dates. Veuillez modifier la p\xE9riode.");
    \u0275\u0275elementEnd()();
  }
}
function LocationNewComponent_Conditional_87_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("Remise fid\xE9lit\xE9 ", ctx_r3.simulationResult.categorieClient, " (-", ctx_r3.simulationResult.pourcentageRemise, "%) :");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("-", \u0275\u0275pipeBind2(5, 3, ctx_r3.simulationResult.montantRemise, "1.2-2"), " DT");
  }
}
function LocationNewComponent_Conditional_87_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50)(1, "span");
    \u0275\u0275text(2, "Remise fid\xE9lit\xE9 :");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Aucune (Client ", ctx_r3.simulationResult.categorieClient, ")");
  }
}
function LocationNewComponent_Conditional_87_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29)(1, "div", 32)(2, "span");
    \u0275\u0275text(3, "V\xE9hicule s\xE9lectionn\xE9 :");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 32)(7, "span");
    \u0275\u0275text(8, "Tarif journalier appliqu\xE9 :");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 32)(12, "span");
    \u0275\u0275text(13, "Dur\xE9e de location :");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 32)(17, "span");
    \u0275\u0275text(18, "Prix de base (HT) :");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span");
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(22, LocationNewComponent_Conditional_87_Conditional_22_Template, 6, 6, "div", 49)(23, LocationNewComponent_Conditional_87_Conditional_23_Template, 5, 1, "div", 50);
    \u0275\u0275elementStart(24, "div", 33)(25, "span");
    \u0275\u0275text(26, "Montant Total Estim\xE9 :");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "number");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", ctx_r3.selectedVehicule?.marque, " ", ctx_r3.selectedVehicule?.modele);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r3.simulationResult.prixJournalier, " DT / jour");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r3.simulationResult.nbJours, " jour(s)");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(21, 7, ctx_r3.simulationResult.prixBase, "1.2-2"), " DT");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.simulationResult.pourcentageRemise > 0 ? 22 : 23);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(29, 10, ctx_r3.simulationResult.montantTotal, "1.2-2"), " DT");
  }
}
var LocationNewComponent = class _LocationNewComponent {
  fb = inject(FormBuilder);
  clientService = inject(ClientService);
  vehiculeService = inject(VehiculeService);
  locationService = inject(LocationService);
  notify = inject(NotificationService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  // Form Controls for Step Validations
  clientStepForm;
  periodStepForm;
  vehicleStepForm;
  // Selected State
  clientSearch = "";
  selectedClient = null;
  clientEligibility = null;
  todayStr = (/* @__PURE__ */ new Date()).toISOString().substring(0, 10);
  calculatedDays = 0;
  selectedVehicule = null;
  availableVehicles = signal(
    [],
    ...ngDevMode ? [{ debugName: "availableVehicles" }] : (
      /* istanbul ignore next */
      []
    )
  );
  simulationResult = null;
  isSubmitting = false;
  allClients = this.clientService.clients;
  filteredClients = computed(
    () => {
      let list = this.allClients();
      if (this.clientSearch.trim()) {
        const q = this.clientSearch.toLowerCase().trim();
        list = list.filter((c) => c.nom.toLowerCase().includes(q) || c.prenom.toLowerCase().includes(q) || c.cin.toLowerCase().includes(q));
      }
      return list;
    },
    ...ngDevMode ? [{ debugName: "filteredClients" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ngOnInit() {
    this.clientStepForm = this.fb.group({
      clientId: [null, [Validators.required]]
    });
    const tomorrow = /* @__PURE__ */ new Date();
    tomorrow.setDate(tomorrow.getDate() + 3);
    const tomorrowStr = tomorrow.toISOString().substring(0, 10);
    this.periodStepForm = this.fb.group({
      dateDebut: [this.todayStr, [Validators.required]],
      dateFinPrevue: [tomorrowStr, [Validators.required]]
    });
    this.vehicleStepForm = this.fb.group({
      vehiculeId: [null, [Validators.required]]
    });
    this.onDateChange();
    this.route.queryParams.subscribe((params) => {
      if (params["clientId"]) {
        const c = this.clientService.clients().find((item) => item.id === +params["clientId"]);
        if (c)
          this.onSelectClient(c);
      }
      if (params["vehiculeId"]) {
        const v = this.vehiculeService.vehicules().find((item) => item.id === +params["vehiculeId"]);
        if (v && v.statut === "DISPONIBLE") {
          this.selectedVehicule = v;
          this.vehicleStepForm.patchValue({ vehiculeId: v.id });
        }
      }
    });
  }
  onSelectClient(client) {
    this.selectedClient = client;
    this.clientService.checkEligibility(client.id).subscribe({
      next: (elig) => {
        this.clientEligibility = elig;
        if (elig.eligible) {
          this.clientStepForm.patchValue({ clientId: client.id });
        } else {
          this.clientStepForm.patchValue({ clientId: null });
        }
        this.runSimulation();
      }
    });
  }
  onDateChange() {
    const debut = this.periodStepForm.get("dateDebut")?.value;
    const fin = this.periodStepForm.get("dateFinPrevue")?.value;
    if (debut && fin) {
      const d1 = new Date(debut).getTime();
      const d2 = new Date(fin).getTime();
      this.calculatedDays = Math.max(0, Math.round((d2 - d1) / (1e3 * 60 * 60 * 24)));
      if (this.calculatedDays > 0) {
        this.loadAvailableVehicles(debut, fin);
      }
    }
  }
  loadAvailableVehicles(debut, fin) {
    this.vehiculeService.getVehiculesDisponibles(debut, fin).subscribe({
      next: (vehs) => {
        this.availableVehicles.set(vehs);
        if (this.selectedVehicule && !vehs.some((v) => v.id === this.selectedVehicule.id)) {
          this.selectedVehicule = null;
          this.vehicleStepForm.patchValue({ vehiculeId: null });
        }
      }
    });
  }
  onSelectVehicle(vehicule) {
    this.selectedVehicule = vehicule;
    this.vehicleStepForm.patchValue({ vehiculeId: vehicule.id });
    this.runSimulation();
  }
  onStepChange(event) {
    if (event.selectedIndex === 3) {
      this.runSimulation();
    }
  }
  runSimulation() {
    if (!this.selectedClient || !this.selectedVehicule)
      return;
    const req = {
      clientId: this.selectedClient.id,
      vehiculeId: this.selectedVehicule.id,
      dateDebut: this.periodStepForm.get("dateDebut")?.value,
      dateFinPrevue: this.periodStepForm.get("dateFinPrevue")?.value
    };
    this.locationService.simulatePrice(req).subscribe({
      next: (res) => {
        this.simulationResult = res;
      }
    });
  }
  confirmBooking() {
    if (!this.selectedClient || !this.selectedVehicule)
      return;
    this.isSubmitting = true;
    const data = {
      clientId: this.selectedClient.id,
      vehiculeId: this.selectedVehicule.id,
      dateDebut: this.periodStepForm.get("dateDebut")?.value,
      dateFinPrevue: this.periodStepForm.get("dateFinPrevue")?.value
    };
    this.locationService.createLocation(data).subscribe({
      next: (loc) => {
        this.notify.success(`R\xE9servation #LOC-${loc.id} cr\xE9\xE9e avec succ\xE8s !`);
        this.router.navigate(["/locations"]);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.notify.error(err.message || "Erreur lors de la cr\xE9ation de la r\xE9servation.");
      }
    });
  }
  static \u0275fac = function LocationNewComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LocationNewComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LocationNewComponent, selectors: [["app-location-new"]], decls: 132, vars: 35, consts: [["stepper", ""], [1, "page-container"], [1, "page-header"], [1, "header-titles"], [1, "header-actions"], ["mat-stroked-button", "", "routerLink", "/locations"], [1, "stepper-card"], [3, "selectionChange", "linear"], ["label", "Client", 3, "stepControl"], [1, "step-content"], [1, "text-muted"], ["appearance", "outline", "subscriptSizing", "dynamic", 2, "width", "100%", "max-width", "450px", "margin-top", "14px"], ["matPrefix", ""], ["matInput", "", "placeholder", "Rechercher...", 3, "ngModelChange", "ngModel"], [1, "selection-grid"], [1, "selectable-item", 3, "selected"], [1, "stepper-actions"], ["mat-flat-button", "", "color", "primary", "matStepperNext", "", 3, "disabled"], ["label", "P\xE9riode", 3, "stepControl"], [2, "display", "flex", "gap", "20px", "flex-wrap", "wrap", "margin-top", "20px", 3, "formGroup"], ["appearance", "outline", 2, "flex", "1", "min-width", "240px"], ["matInput", "", "type", "date", "formControlName", "dateDebut", 3, "change", "min"], ["matSuffix", ""], ["matInput", "", "type", "date", "formControlName", "dateFinPrevue", 3, "change", "min"], [1, "card-box", 2, "margin-top", "14px", "background", "#f0fdf4", "border-color", "#bbf7d0"], ["mat-button", "", "matStepperPrevious", ""], ["label", "V\xE9hicule", 3, "stepControl"], [1, "ineligible-warning", 2, "margin-top", "20px"], ["label", "Simulation du prix"], [1, "simulation-card"], ["label", "Confirmation"], [1, "simulation-card", 2, "margin-top", "16px"], [1, "sim-row"], [1, "sim-row", "highlight"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"], [1, "selectable-item", 3, "click"], [1, "select-check"], [1, "item-title"], [1, "item-sub"], [2, "margin-top", "8px"], [1, "category-badge", 3, "ngClass"], [1, "eligible-success"], [1, "ineligible-warning"], [1, "selectable-vehicle"], [3, "src", "alt"], [1, "veh-info"], [1, "veh-name"], [1, "veh-plate"], [1, "veh-price"], [1, "sim-row", "discount"], [1, "sim-row", "text-muted"]], template: function LocationNewComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div", 3)(3, "h1")(4, "mat-icon");
      \u0275\u0275text(5, "add_circle_outline");
      \u0275\u0275elementEnd();
      \u0275\u0275text(6, " Nouvelle R\xE9servation de Location ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p");
      \u0275\u0275text(8, "Assistant de r\xE9servation en 5 \xE9tapes guid\xE9es avec contr\xF4le d'\xE9ligibilit\xE9 et calcul de prix");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 4)(10, "a", 5)(11, "mat-icon");
      \u0275\u0275text(12, "arrow_back");
      \u0275\u0275elementEnd();
      \u0275\u0275text(13, " Retour aux locations ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(14, "div", 6)(15, "mat-stepper", 7, 0);
      \u0275\u0275listener("selectionChange", function LocationNewComponent_Template_mat_stepper_selectionChange_15_listener($event) {
        return ctx.onStepChange($event);
      });
      \u0275\u0275elementStart(17, "mat-step", 8)(18, "div", 9)(19, "h3");
      \u0275\u0275text(20, "\xC9tape 1 : S\xE9lectionner le client demandeur");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "p", 10);
      \u0275\u0275text(22, "Recherchez et s\xE9lectionnez le client pour v\xE9rifier automatiquement son \xE9ligibilit\xE9 (\xE2ge \u2265 21 ans, permis valide).");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "mat-form-field", 11)(24, "mat-label");
      \u0275\u0275text(25, "Filtrer les clients par nom ou CIN");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "mat-icon", 12);
      \u0275\u0275text(27, "search");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "input", 13);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function LocationNewComponent_Template_input_ngModelChange_28_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.clientSearch, $event) || (ctx.clientSearch = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "div", 14);
      \u0275\u0275repeaterCreate(30, LocationNewComponent_For_31_Template, 11, 8, "div", 15, _forTrack0);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(32, LocationNewComponent_Conditional_32_Template, 2, 1);
      \u0275\u0275elementStart(33, "div", 16);
      \u0275\u0275element(34, "div");
      \u0275\u0275elementStart(35, "button", 17);
      \u0275\u0275text(36, " Continuer vers la p\xE9riode ");
      \u0275\u0275elementStart(37, "mat-icon");
      \u0275\u0275text(38, "arrow_forward");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(39, "mat-step", 18)(40, "div", 9)(41, "h3");
      \u0275\u0275text(42, "\xC9tape 2 : D\xE9finir la p\xE9riode de location");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "p", 10);
      \u0275\u0275text(44, "Indiquez la date de d\xE9part et la date pr\xE9visionnelle de retour.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "form", 19)(46, "mat-form-field", 20)(47, "mat-label");
      \u0275\u0275text(48, "Date de d\xE9but");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "input", 21);
      \u0275\u0275controlCreate();
      \u0275\u0275listener("change", function LocationNewComponent_Template_input_change_49_listener() {
        return ctx.onDateChange();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(50, "mat-icon", 22);
      \u0275\u0275text(51, "calendar_today");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(52, "mat-form-field", 20)(53, "mat-label");
      \u0275\u0275text(54, "Date de fin pr\xE9vue");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(55, "input", 23);
      \u0275\u0275controlCreate();
      \u0275\u0275listener("change", function LocationNewComponent_Template_input_change_55_listener() {
        return ctx.onDateChange();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "mat-icon", 22);
      \u0275\u0275text(57, "event");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(58, LocationNewComponent_Conditional_58_Template, 4, 1, "div", 24);
      \u0275\u0275elementStart(59, "div", 16)(60, "button", 25);
      \u0275\u0275text(61, "Pr\xE9c\xE9dent");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(62, "button", 17);
      \u0275\u0275text(63, " Voir les v\xE9hicules disponibles ");
      \u0275\u0275elementStart(64, "mat-icon");
      \u0275\u0275text(65, "arrow_forward");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(66, "mat-step", 26)(67, "div", 9)(68, "h3");
      \u0275\u0275text(69, "\xC9tape 3 : Choisir un v\xE9hicule disponible sur cette p\xE9riode");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(70, "p", 10);
      \u0275\u0275text(71, "Seuls les v\xE9hicules disponibles (sans chevauchement de r\xE9servation et hors maintenance) sont propos\xE9s.");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(72, LocationNewComponent_Conditional_72_Template, 3, 0, "div", 14)(73, LocationNewComponent_Conditional_73_Template, 5, 0, "div", 27);
      \u0275\u0275elementStart(74, "div", 16)(75, "button", 25);
      \u0275\u0275text(76, "Pr\xE9c\xE9dent");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(77, "button", 17);
      \u0275\u0275text(78, " Simuler le prix ");
      \u0275\u0275elementStart(79, "mat-icon");
      \u0275\u0275text(80, "arrow_forward");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(81, "mat-step", 28)(82, "div", 9)(83, "h3");
      \u0275\u0275text(84, "\xC9tape 4 : D\xE9tail et simulation tarifaire");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(85, "p", 10);
      \u0275\u0275text(86, "Calcul automatique du tarif journalier, du nombre de jours et application de la remise de fid\xE9lit\xE9.");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(87, LocationNewComponent_Conditional_87_Template, 30, 13, "div", 29);
      \u0275\u0275elementStart(88, "div", 16)(89, "button", 25);
      \u0275\u0275text(90, "Pr\xE9c\xE9dent");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(91, "button", 17);
      \u0275\u0275text(92, " R\xE9capitulatif & Confirmation ");
      \u0275\u0275elementStart(93, "mat-icon");
      \u0275\u0275text(94, "arrow_forward");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(95, "mat-step", 30)(96, "div", 9)(97, "h3");
      \u0275\u0275text(98, "\xC9tape 5 : Valider la r\xE9servation");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(99, "p", 10);
      \u0275\u0275text(100, "V\xE9rifiez les informations avant d'enregistrer la r\xE9servation.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(101, "div", 31)(102, "div", 32)(103, "span");
      \u0275\u0275text(104, "Client :");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(105, "strong");
      \u0275\u0275text(106);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(107, "div", 32)(108, "span");
      \u0275\u0275text(109, "V\xE9hicule :");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(110, "strong");
      \u0275\u0275text(111);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(112, "div", 32)(113, "span");
      \u0275\u0275text(114, "Dates :");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(115, "strong");
      \u0275\u0275text(116);
      \u0275\u0275pipe(117, "date");
      \u0275\u0275pipe(118, "date");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(119, "div", 33)(120, "span");
      \u0275\u0275text(121, "Montant Total :");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(122, "span");
      \u0275\u0275text(123);
      \u0275\u0275pipe(124, "number");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(125, "div", 16)(126, "button", 25);
      \u0275\u0275text(127, "Pr\xE9c\xE9dent");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(128, "button", 34);
      \u0275\u0275listener("click", function LocationNewComponent_Template_button_click_128_listener() {
        return ctx.confirmBooking();
      });
      \u0275\u0275elementStart(129, "mat-icon");
      \u0275\u0275text(130, "check_circle");
      \u0275\u0275elementEnd();
      \u0275\u0275text(131, " Confirmer la r\xE9servation ");
      \u0275\u0275elementEnd()()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(15);
      \u0275\u0275property("linear", true);
      \u0275\u0275advance(2);
      \u0275\u0275property("stepControl", ctx.clientStepForm);
      \u0275\u0275advance(11);
      \u0275\u0275twoWayProperty("ngModel", ctx.clientSearch);
      \u0275\u0275control();
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.filteredClients());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.selectedClient ? 32 : -1);
      \u0275\u0275advance(3);
      \u0275\u0275property("disabled", !ctx.selectedClient || !ctx.clientEligibility?.eligible);
      \u0275\u0275advance(4);
      \u0275\u0275property("stepControl", ctx.periodStepForm);
      \u0275\u0275advance(6);
      \u0275\u0275property("formGroup", ctx.periodStepForm);
      \u0275\u0275advance(4);
      \u0275\u0275property("min", ctx.todayStr);
      \u0275\u0275control();
      \u0275\u0275advance(6);
      \u0275\u0275property("min", ctx.periodStepForm.get("dateDebut")?.value || ctx.todayStr);
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.calculatedDays > 0 ? 58 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", ctx.periodStepForm.invalid || ctx.calculatedDays <= 0);
      \u0275\u0275advance(4);
      \u0275\u0275property("stepControl", ctx.vehicleStepForm);
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.availableVehicles().length > 0 ? 72 : 73);
      \u0275\u0275advance(5);
      \u0275\u0275property("disabled", !ctx.selectedVehicule);
      \u0275\u0275advance(10);
      \u0275\u0275conditional(ctx.simulationResult ? 87 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", !ctx.simulationResult);
      \u0275\u0275advance(15);
      \u0275\u0275textInterpolate3("", ctx.selectedClient?.prenom, " ", ctx.selectedClient?.nom, " (CIN : ", ctx.selectedClient?.cin, ")");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate3("", ctx.selectedVehicule?.marque, " ", ctx.selectedVehicule?.modele, " (", ctx.selectedVehicule?.immatriculation, ")");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate2("Du ", \u0275\u0275pipeBind2(117, 26, ctx.periodStepForm.get("dateDebut")?.value, "dd/MM/yyyy"), " au ", \u0275\u0275pipeBind2(118, 29, ctx.periodStepForm.get("dateFinPrevue")?.value, "dd/MM/yyyy"));
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(124, 32, ctx.simulationResult?.montantTotal, "1.2-2"), " DT");
      \u0275\u0275advance(5);
      \u0275\u0275property("disabled", ctx.isSubmitting);
    }
  }, dependencies: [CommonModule, NgClass, RouterModule, RouterLink, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, ReactiveFormsModule, FormGroupDirective, FormControlName, MatStepperModule, MatStep, MatStepper, MatStepperNext, MatStepperPrevious, MatFormFieldModule, MatFormField, MatLabel, MatPrefix, MatSuffix, MatInputModule, MatInput, MatButtonModule, MatButton, MatIconModule, MatIcon, DecimalPipe, DatePipe], styles: ["\n.stepper-card[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  border-radius: var(--%NS%radius-lg);\n  border: 1px solid var(--%NS%border-color);\n  box-shadow: var(--%NS%shadow-sm);\n  padding: 24px;\n}\n.step-content[_ngcontent-%COMP%] {\n  padding: 20px 0;\n  min-height: 350px;\n}\n.selection-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));\n  gap: 16px;\n  margin-top: 16px;\n}\n.selectable-item[_ngcontent-%COMP%] {\n  border: 1px solid var(--%NS%border-color);\n  border-radius: var(--%NS%radius-md);\n  padding: 16px;\n  cursor: pointer;\n  transition:\n    border-color 0.15s ease,\n    background-color 0.15s ease,\n    box-shadow 0.15s ease;\n  background: var(--%NS%bg-card);\n  position: relative;\n}\n.selectable-item[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%primary-color);\n  box-shadow: var(--%NS%shadow-sm);\n}\n.selectable-item.selected[_ngcontent-%COMP%] {\n  border: 2px solid var(--%NS%primary-color);\n  background: var(--%NS%primary-light);\n}\n.selectable-item.selected[_ngcontent-%COMP%]   .select-check[_ngcontent-%COMP%] {\n  display: flex;\n}\n.selectable-item[_ngcontent-%COMP%]   .select-check[_ngcontent-%COMP%] {\n  display: none;\n  position: absolute;\n  top: 10px;\n  right: 10px;\n  color: var(--%NS%primary-color);\n}\n.selectable-item[_ngcontent-%COMP%]   .item-title[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 0.98rem;\n  color: var(--%NS%text-main);\n  margin-bottom: 4px;\n}\n.selectable-item[_ngcontent-%COMP%]   .item-sub[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  color: var(--%NS%text-muted);\n}\n.selectable-vehicle[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 14px;\n  align-items: center;\n}\n.selectable-vehicle[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 60px;\n  object-fit: cover;\n  border-radius: 6px;\n}\n.selectable-vehicle[_ngcontent-%COMP%]   .veh-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.selectable-vehicle[_ngcontent-%COMP%]   .veh-info[_ngcontent-%COMP%]   .veh-name[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 0.95rem;\n  color: var(--%NS%text-main);\n}\n.selectable-vehicle[_ngcontent-%COMP%]   .veh-info[_ngcontent-%COMP%]   .veh-plate[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  color: var(--%NS%text-muted);\n  font-family: monospace;\n}\n.selectable-vehicle[_ngcontent-%COMP%]   .veh-info[_ngcontent-%COMP%]   .veh-price[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  font-weight: 700;\n  color: var(--%NS%primary-color);\n  margin-top: 4px;\n  font-variant-numeric: tabular-nums;\n}\n.ineligible-warning[_ngcontent-%COMP%] {\n  background: var(--%NS%danger-light);\n  border: 1px solid #fecaca;\n  color: var(--%NS%danger-color);\n  padding: 14px 18px;\n  border-radius: var(--%NS%radius-md);\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-top: 16px;\n  font-size: 0.9rem;\n  font-weight: 600;\n}\n.eligible-success[_ngcontent-%COMP%] {\n  background: var(--%NS%success-light);\n  border: 1px solid #cce3d3;\n  color: var(--%NS%success-color);\n  padding: 14px 18px;\n  border-radius: var(--%NS%radius-md);\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-top: 16px;\n  font-size: 0.9rem;\n  font-weight: 600;\n}\n.simulation-card[_ngcontent-%COMP%] {\n  max-width: 600px;\n  margin: 0 auto;\n  border: 1px solid var(--%NS%border-color);\n  border-radius: var(--%NS%radius-lg);\n  padding: 24px;\n  background: var(--%NS%bg-main);\n}\n.simulation-card[_ngcontent-%COMP%]   .sim-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  padding: 10px 0;\n  border-bottom: 1px solid var(--%NS%border-color);\n  font-size: 0.95rem;\n  font-variant-numeric: tabular-nums;\n}\n.simulation-card[_ngcontent-%COMP%]   .sim-row.highlight[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 700;\n  color: var(--%NS%primary-color);\n  border-bottom: none;\n  padding-top: 16px;\n}\n.simulation-card[_ngcontent-%COMP%]   .sim-row.discount[_ngcontent-%COMP%] {\n  color: var(--%NS%success-color);\n  font-weight: 600;\n}\n.stepper-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  margin-top: 28px;\n  padding-top: 20px;\n  border-top: 1px solid var(--%NS%border-color);\n}\n/*# sourceMappingURL=location-new.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LocationNewComponent, [{
    type: Component,
    args: [{ selector: "app-location-new", standalone: true, imports: [
      CommonModule,
      RouterModule,
      FormsModule,
      ReactiveFormsModule,
      MatStepperModule,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatIconModule
    ], template: `<div class="page-container">
  <!-- Page Header -->
  <div class="page-header">
    <div class="header-titles">
      <h1>
        <mat-icon>add_circle_outline</mat-icon>
        Nouvelle R\xE9servation de Location
      </h1>
      <p>Assistant de r\xE9servation en 5 \xE9tapes guid\xE9es avec contr\xF4le d'\xE9ligibilit\xE9 et calcul de prix</p>
    </div>
    <div class="header-actions">
      <a mat-stroked-button routerLink="/locations">
        <mat-icon>arrow_back</mat-icon>
        Retour aux locations
      </a>
    </div>
  </div>

  <div class="stepper-card">
    <mat-stepper [linear]="true" #stepper (selectionChange)="onStepChange($event)">

      <!-- \xC9TAPE 1 : CHOIX DU CLIENT -->
      <mat-step [stepControl]="clientStepForm" label="Client">
        <div class="step-content">
          <h3>\xC9tape 1 : S\xE9lectionner le client demandeur</h3>
          <p class="text-muted">Recherchez et s\xE9lectionnez le client pour v\xE9rifier automatiquement son \xE9ligibilit\xE9 (\xE2ge \u2265 21 ans, permis valide).</p>

          <mat-form-field appearance="outline" style="width: 100%; max-width: 450px; margin-top: 14px;" subscriptSizing="dynamic">
            <mat-label>Filtrer les clients par nom ou CIN</mat-label>
            <mat-icon matPrefix>search</mat-icon>
            <input matInput [(ngModel)]="clientSearch" placeholder="Rechercher..." />
          </mat-form-field>

          <div class="selection-grid">
            @for (c of filteredClients(); track c.id) {
              <div
                class="selectable-item"
                [class.selected]="selectedClient?.id === c.id"
                (click)="onSelectClient(c)">
                <div class="select-check">
                  <mat-icon>check_circle</mat-icon>
                </div>
                <div class="item-title">{{ c.prenom }} {{ c.nom }}</div>
                <div class="item-sub">CIN : {{ c.cin }} \u2022 {{ c.telephone }}</div>
                <div style="margin-top: 8px;">
                  <span class="category-badge" [ngClass]="'cat-' + c.categorieClient.toLowerCase()">
                    {{ c.categorieClient }}
                  </span>
                </div>
              </div>
            }
          </div>

          <!-- Eligibility Result feedback -->
          @if (selectedClient) {
            @if (clientEligibility?.eligible) {
              <div class="eligible-success">
                <mat-icon>check_circle</mat-icon>
                <div>
                  <strong>Client \xE9ligible :</strong>
                  {{ selectedClient.prenom }} {{ selectedClient.nom }} a {{ clientEligibility?.age }} ans et un permis valide jusqu'au {{ selectedClient.dateExpirationPermis }}.
                </div>
              </div>
            } @else {
              <div class="ineligible-warning">
                <mat-icon>gpp_bad</mat-icon>
                <div>
                  <strong>Attention, client in\xE9ligible :</strong>
                  {{ clientEligibility?.motif }}
                </div>
              </div>
            }
          }

          <div class="stepper-actions">
            <div></div>
            <button mat-flat-button color="primary" matStepperNext [disabled]="!selectedClient || !clientEligibility?.eligible">
              Continuer vers la p\xE9riode
              <mat-icon>arrow_forward</mat-icon>
            </button>
          </div>
        </div>
      </mat-step>

      <!-- \xC9TAPE 2 : CHOIX DE LA P\xC9RIODE -->
      <mat-step [stepControl]="periodStepForm" label="P\xE9riode">
        <div class="step-content">
          <h3>\xC9tape 2 : D\xE9finir la p\xE9riode de location</h3>
          <p class="text-muted">Indiquez la date de d\xE9part et la date pr\xE9visionnelle de retour.</p>

          <form [formGroup]="periodStepForm" style="display: flex; gap: 20px; flex-wrap: wrap; margin-top: 20px;">
            <mat-form-field appearance="outline" style="flex: 1; min-width: 240px;">
              <mat-label>Date de d\xE9but</mat-label>
              <input matInput type="date" formControlName="dateDebut" [min]="todayStr" (change)="onDateChange()" />
              <mat-icon matSuffix>calendar_today</mat-icon>
            </mat-form-field>

            <mat-form-field appearance="outline" style="flex: 1; min-width: 240px;">
              <mat-label>Date de fin pr\xE9vue</mat-label>
              <input matInput type="date" formControlName="dateFinPrevue" [min]="periodStepForm.get('dateDebut')?.value || todayStr" (change)="onDateChange()" />
              <mat-icon matSuffix>event</mat-icon>
            </mat-form-field>
          </form>

          @if (calculatedDays > 0) {
            <div class="card-box" style="margin-top: 14px; background: #f0fdf4; border-color: #bbf7d0;">
              <strong>Dur\xE9e calcul\xE9e :</strong> {{ calculatedDays }} jour(s) de location.
            </div>
          }

          <div class="stepper-actions">
            <button mat-button matStepperPrevious>Pr\xE9c\xE9dent</button>
            <button mat-flat-button color="primary" matStepperNext [disabled]="periodStepForm.invalid || calculatedDays <= 0">
              Voir les v\xE9hicules disponibles
              <mat-icon>arrow_forward</mat-icon>
            </button>
          </div>
        </div>
      </mat-step>

      <!-- \xC9TAPE 3 : CHOIX DU V\xC9HICULE DISPONIBLE -->
      <mat-step [stepControl]="vehicleStepForm" label="V\xE9hicule">
        <div class="step-content">
          <h3>\xC9tape 3 : Choisir un v\xE9hicule disponible sur cette p\xE9riode</h3>
          <p class="text-muted">Seuls les v\xE9hicules disponibles (sans chevauchement de r\xE9servation et hors maintenance) sont propos\xE9s.</p>

          @if (availableVehicles().length > 0) {
            <div class="selection-grid">
              @for (v of availableVehicles(); track v.id) {
                <div
                  class="selectable-item"
                  [class.selected]="selectedVehicule?.id === v.id"
                  (click)="onSelectVehicle(v)">
                  <div class="select-check">
                    <mat-icon>check_circle</mat-icon>
                  </div>
                  <div class="selectable-vehicle">
                    <img [src]="v.imageUrl" [alt]="v.marque" />
                    <div class="veh-info">
                      <div class="veh-name">{{ v.marque }} {{ v.modele }}</div>
                      <div class="veh-plate">{{ v.immatriculation }} \u2022 {{ v.carburant }}</div>
                      <div class="veh-price">{{ v.prixJournalier }} DT / jour</div>
                    </div>
                  </div>
                </div>
              }
            </div>
          } @else {
            <div class="ineligible-warning" style="margin-top: 20px;">
              <mat-icon>warning</mat-icon>
              <span>Aucun v\xE9hicule n'est disponible sur cette plage de dates. Veuillez modifier la p\xE9riode.</span>
            </div>
          }

          <div class="stepper-actions">
            <button mat-button matStepperPrevious>Pr\xE9c\xE9dent</button>
            <button mat-flat-button color="primary" matStepperNext [disabled]="!selectedVehicule">
              Simuler le prix
              <mat-icon>arrow_forward</mat-icon>
            </button>
          </div>
        </div>
      </mat-step>

      <!-- \xC9TAPE 4 : SIMULATION DU PRIX -->
      <mat-step label="Simulation du prix">
        <div class="step-content">
          <h3>\xC9tape 4 : D\xE9tail et simulation tarifaire</h3>
          <p class="text-muted">Calcul automatique du tarif journalier, du nombre de jours et application de la remise de fid\xE9lit\xE9.</p>

          @if (simulationResult) {
            <div class="simulation-card">
              <div class="sim-row">
                <span>V\xE9hicule s\xE9lectionn\xE9 :</span>
                <strong>{{ selectedVehicule?.marque }} {{ selectedVehicule?.modele }}</strong>
              </div>
              <div class="sim-row">
                <span>Tarif journalier appliqu\xE9 :</span>
                <span>{{ simulationResult.prixJournalier }} DT / jour</span>
              </div>
              <div class="sim-row">
                <span>Dur\xE9e de location :</span>
                <span>{{ simulationResult.nbJours }} jour(s)</span>
              </div>
              <div class="sim-row">
                <span>Prix de base (HT) :</span>
                <span>{{ simulationResult.prixBase | number:'1.2-2' }} DT</span>
              </div>

              @if (simulationResult.pourcentageRemise > 0) {
                <div class="sim-row discount">
                  <span>Remise fid\xE9lit\xE9 {{ simulationResult.categorieClient }} (-{{ simulationResult.pourcentageRemise }}%) :</span>
                  <span>-{{ simulationResult.montantRemise | number:'1.2-2' }} DT</span>
                </div>
              } @else {
                <div class="sim-row text-muted">
                  <span>Remise fid\xE9lit\xE9 :</span>
                  <span>Aucune (Client {{ simulationResult.categorieClient }})</span>
                </div>
              }

              <div class="sim-row highlight">
                <span>Montant Total Estim\xE9 :</span>
                <span>{{ simulationResult.montantTotal | number:'1.2-2' }} DT</span>
              </div>
            </div>
          }

          <div class="stepper-actions">
            <button mat-button matStepperPrevious>Pr\xE9c\xE9dent</button>
            <button mat-flat-button color="primary" matStepperNext [disabled]="!simulationResult">
              R\xE9capitulatif & Confirmation
              <mat-icon>arrow_forward</mat-icon>
            </button>
          </div>
        </div>
      </mat-step>

      <!-- \xC9TAPE 5 : CONFIRMATION -->
      <mat-step label="Confirmation">
        <div class="step-content">
          <h3>\xC9tape 5 : Valider la r\xE9servation</h3>
          <p class="text-muted">V\xE9rifiez les informations avant d'enregistrer la r\xE9servation.</p>

          <div class="simulation-card" style="margin-top: 16px;">
            <div class="sim-row">
              <span>Client :</span>
              <strong>{{ selectedClient?.prenom }} {{ selectedClient?.nom }} (CIN : {{ selectedClient?.cin }})</strong>
            </div>
            <div class="sim-row">
              <span>V\xE9hicule :</span>
              <strong>{{ selectedVehicule?.marque }} {{ selectedVehicule?.modele }} ({{ selectedVehicule?.immatriculation }})</strong>
            </div>
            <div class="sim-row">
              <span>Dates :</span>
              <strong>Du {{ periodStepForm.get('dateDebut')?.value | date:'dd/MM/yyyy' }} au {{ periodStepForm.get('dateFinPrevue')?.value | date:'dd/MM/yyyy' }}</strong>
            </div>
            <div class="sim-row highlight">
              <span>Montant Total :</span>
              <span>{{ simulationResult?.montantTotal | number:'1.2-2' }} DT</span>
            </div>
          </div>

          <div class="stepper-actions">
            <button mat-button matStepperPrevious>Pr\xE9c\xE9dent</button>
            <button mat-flat-button color="primary" [disabled]="isSubmitting" (click)="confirmBooking()">
              <mat-icon>check_circle</mat-icon>
              Confirmer la r\xE9servation
            </button>
          </div>
        </div>
      </mat-step>

    </mat-stepper>
  </div>
</div>
`, styles: ["/* src/app/features/locations/location-new/location-new.component.scss */\n.stepper-card {\n  background: var(--bg-card);\n  border-radius: var(--radius-lg);\n  border: 1px solid var(--border-color);\n  box-shadow: var(--shadow-sm);\n  padding: 24px;\n}\n.step-content {\n  padding: 20px 0;\n  min-height: 350px;\n}\n.selection-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));\n  gap: 16px;\n  margin-top: 16px;\n}\n.selectable-item {\n  border: 1px solid var(--border-color);\n  border-radius: var(--radius-md);\n  padding: 16px;\n  cursor: pointer;\n  transition:\n    border-color 0.15s ease,\n    background-color 0.15s ease,\n    box-shadow 0.15s ease;\n  background: var(--bg-card);\n  position: relative;\n}\n.selectable-item:hover {\n  border-color: var(--primary-color);\n  box-shadow: var(--shadow-sm);\n}\n.selectable-item.selected {\n  border: 2px solid var(--primary-color);\n  background: var(--primary-light);\n}\n.selectable-item.selected .select-check {\n  display: flex;\n}\n.selectable-item .select-check {\n  display: none;\n  position: absolute;\n  top: 10px;\n  right: 10px;\n  color: var(--primary-color);\n}\n.selectable-item .item-title {\n  font-weight: 600;\n  font-size: 0.98rem;\n  color: var(--text-main);\n  margin-bottom: 4px;\n}\n.selectable-item .item-sub {\n  font-size: 0.82rem;\n  color: var(--text-muted);\n}\n.selectable-vehicle {\n  display: flex;\n  gap: 14px;\n  align-items: center;\n}\n.selectable-vehicle img {\n  width: 80px;\n  height: 60px;\n  object-fit: cover;\n  border-radius: 6px;\n}\n.selectable-vehicle .veh-info {\n  flex: 1;\n}\n.selectable-vehicle .veh-info .veh-name {\n  font-weight: 600;\n  font-size: 0.95rem;\n  color: var(--text-main);\n}\n.selectable-vehicle .veh-info .veh-plate {\n  font-size: 0.78rem;\n  color: var(--text-muted);\n  font-family: monospace;\n}\n.selectable-vehicle .veh-info .veh-price {\n  font-size: 0.9rem;\n  font-weight: 700;\n  color: var(--primary-color);\n  margin-top: 4px;\n  font-variant-numeric: tabular-nums;\n}\n.ineligible-warning {\n  background: var(--danger-light);\n  border: 1px solid #fecaca;\n  color: var(--danger-color);\n  padding: 14px 18px;\n  border-radius: var(--radius-md);\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-top: 16px;\n  font-size: 0.9rem;\n  font-weight: 600;\n}\n.eligible-success {\n  background: var(--success-light);\n  border: 1px solid #cce3d3;\n  color: var(--success-color);\n  padding: 14px 18px;\n  border-radius: var(--radius-md);\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-top: 16px;\n  font-size: 0.9rem;\n  font-weight: 600;\n}\n.simulation-card {\n  max-width: 600px;\n  margin: 0 auto;\n  border: 1px solid var(--border-color);\n  border-radius: var(--radius-lg);\n  padding: 24px;\n  background: var(--bg-main);\n}\n.simulation-card .sim-row {\n  display: flex;\n  justify-content: space-between;\n  padding: 10px 0;\n  border-bottom: 1px solid var(--border-color);\n  font-size: 0.95rem;\n  font-variant-numeric: tabular-nums;\n}\n.simulation-card .sim-row.highlight {\n  font-size: 1.2rem;\n  font-weight: 700;\n  color: var(--primary-color);\n  border-bottom: none;\n  padding-top: 16px;\n}\n.simulation-card .sim-row.discount {\n  color: var(--success-color);\n  font-weight: 600;\n}\n.stepper-actions {\n  display: flex;\n  justify-content: space-between;\n  margin-top: 28px;\n  padding-top: 20px;\n  border-top: 1px solid var(--border-color);\n}\n/*# sourceMappingURL=location-new.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LocationNewComponent, { className: "LocationNewComponent", filePath: "src/app/features/locations/location-new/location-new.component.ts", lineNumber: 35 });
})();
export {
  LocationNewComponent
};
//# debugId=d9e0f159-b3e7-5ceb-98fc-c9be84cb6439
//# sourceMappingURL=chunk-GES5RADP.js.map
