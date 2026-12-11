import React, { useState, useEffect, useRef, useMemo } from 'react';
import { AlertCircle, AlertTriangle, Plus, Upload, Download, Calendar, Activity, CheckCircle, X, Edit, Filter, TrendingUp, Users, Menu, ChevronLeft, ChevronDown, ChevronRight, Trash2, RotateCcw, Bell, Share2, Package, History, Boxes, ClipboardList, FileText } from 'lucide-react';
import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { useStorage } from './hooks/useStorage';
import PmModal from './components/PmModal';
import CalendarModal from './components/CalendarModal';
import AddSiteForm from './components/sites/AddSiteForm';
import UpdateSiteForm from './components/sites/UpdateSiteForm';
import EditSiteForm from './components/sites/EditSiteForm';
import DeleteSiteConfirmModal from './components/sites/DeleteSiteConfirmModal';
import SitesStats from './components/sites/SitesStats';
import SitesTechnicianFilter from './components/sites/SitesTechnicianFilter';
import SidebarSitesActions from './components/sites/SidebarSitesActions';
import TechnicianNhSiteUpdateModal from './components/sites/TechnicianNhSiteUpdateModal';
import NhQuarantineCenterModal from './components/sites/NhQuarantineCenterModal';
import DataAnalysisModal from './components/analysis/DataAnalysisModal';
import GeHistoryModal from './components/ge-history/GeHistoryModal';
import GeSitePickerModal from './components/ge-history/GeSitePickerModal';
import DashboardHeader from './components/dashboard/DashboardHeader';
import DashboardKpiGrid from './components/dashboard/DashboardKpiGrid';
import DashboardDetailsModal from './components/dashboard/DashboardDetailsModal';
import AccountModal from './components/account/AccountModal';
import UsersModal from './components/users/UsersModal';
import PresenceModal from './components/presence/PresenceModal';
import NotificationsBell from './components/notifications/NotificationsBell';
import ResetConfirmModal from './components/reset/ResetConfirmModal';
import InterventionsModal from './components/interventions/InterventionsModal';
import HistoryModal from './components/history/HistoryModal';
import AirFilterHistoryModal from './components/AirFilterHistoryModal';
import HtcWarehouseModal from './components/htc/HtcWarehouseModal';
import HtcDashboard from './components/htc/HtcDashboard';
import UploadBannerModal from './components/fiche/UploadBannerModal';
import FicheModal from './components/fiche/FicheModal';
import SuperAdminFicheChoiceModal from './components/fiche/SuperAdminFicheChoiceModal';
import DayDetailsModal from './components/calendar/DayDetailsModal';
import ColisKitsVidangesModal from './components/colis-kits/ColisKitsVidangesModal';
import StockConsumablesModal from './components/StockConsumablesModal';
import WarehouseDashboard from './components/dashboard/WarehouseDashboard';
import TechnicianCalendarModal from './components/calendar/TechnicianCalendarModal';
import ToastStack from './components/feedback/ToastStack';
import { subscribeToasts, toastAlert, startOperation, toast } from './utils/feedback';
 

import {
  calculateRegime,
  calculateDiffNHs,
  calculateEstimatedNH,
  calculateEPVDates,
  formatDate,
  formatDateTime,
  getDaysUntil,
  getUrgencyClass,
  getEPVTilesCount,
  isInCurrentMonth,
  isInNextMonth
} from './utils/calculations';

const APP_VERSION = '6.46.0';
const APP_VERSION_STORAGE_KEY = 'gma_app_version_seen';
const APP_VERSION_SNOOZED_AT_KEY = 'gma_app_update_snoozed_at';
const APP_VERSION_DISMISSED_KEY = 'gma_app_update_dismissed_for';
const APP_VERSION_FORCE_AFTER_DAYS = 0;
const APP_VERSION_FORCE_FOR_ANY_UPDATE = true;
const APP_VERSION_REQUIRED_KEY = 'gma_app_required_version';
const DAILY_NH_UPDATE_STORAGE_KEY = 'gma_daily_nh_update_ymd';
const STHIC_LOGO_SRC = '/Logo_sthic.png';
const SPLASH_MIN_MS = 3000;
const DISABLE_PUSH_NOTIFICATIONS = true;
const DISABLE_NOTIFICATIONS_FEATURE = true;
const DISABLE_PRESENCE_FEATURE = true;
const DISABLE_META_VERSION_POLLING = false;
const INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000;
const INACTIVITY_WARNING_MS = 5 * 60 * 1000;
const INACTIVITY_STORAGE_KEY = 'gma_last_activity';

// Tous les appels alert(...) de ce module sont routés vers le centre de
// notifications (toast non bloquant) au lieu du popup natif bloquant.
const alert = toastAlert;

// Exécute une opération async en affichant un toast "en cours" (spinner)
// pendant toute la durée, puis le ferme — le résultat est notifié par les
// alert()/toast.* existants du handler.
const runOp = async (title, fn, detail) => {
  const op = startOperation(title, detail);
  try {
    return await fn(op);
  } finally {
    op.dismiss();
  }
};

// En-tête de section du menu vertical.
const MenuSectionTitle = ({ children }) => (
  <div className="mt-3 mb-1 px-3 pt-3 text-[11px] font-bold uppercase tracking-wider text-sky-300/70 border-t border-white/10">
    {children}
  </div>
);

// En-tête de section pliable/dépliable du menu vertical.
const MenuSectionCollapsible = ({ title, open, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    className="mt-3 mb-1 px-3 pt-3 w-full flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-300/70 border-t border-white/10 hover:text-sky-200 transition-colors text-left"
  >
    {open ? <ChevronDown size={13} className="flex-shrink-0" /> : <ChevronRight size={13} className="flex-shrink-0" />}
    <span>{title}</span>
  </button>
);

const GeneratorMaintenanceApp = () => {
  const storage = useStorage();
  const [toasts, setToasts] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarDockedOpen, setSidebarDockedOpen] = useState(true);
  const [sites, setSites] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editSiteFormMode, setEditSiteFormMode] = useState('full');
  const [siteEditChoiceOpen, setSiteEditChoiceOpen] = useState(false);
  const [siteEditChoiceSite, setSiteEditChoiceSite] = useState(null);
  const [vidangeInterventionChoiceOpen, setVidangeInterventionChoiceOpen] = useState(false);
  const [vidangeInterventionChoiceSite, setVidangeInterventionChoiceSite] = useState(null);
  const [vidangeInterventionChoiceItems, setVidangeInterventionChoiceItems] = useState([]);
  const [vidangeInterventionChoiceBusy, setVidangeInterventionChoiceBusy] = useState(false);
  const [vidangeInterventionChoiceError, setVidangeInterventionChoiceError] = useState('');
  const [vidangeChosenIntervention, setVidangeChosenIntervention] = useState(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showFicheModal, setShowFicheModal] = useState(false);
  const [superAdminFicheChoiceOpen, setSuperAdminFicheChoiceOpen] = useState(false);
  const [superAdminFicheChoiceSite, setSuperAdminFicheChoiceSite] = useState(null);
  const [superAdminFicheChoiceBusy, setSuperAdminFicheChoiceBusy] = useState(false);
  const [superAdminFicheChoiceSummary, setSuperAdminFicheChoiceSummary] = useState('');
  const [superAdminFicheChoiceMeta, setSuperAdminFicheChoiceMeta] = useState(null);
  const [showBannerUpload, setShowBannerUpload] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showAirFilterHistory, setShowAirFilterHistory] = useState(false);
  const [showInterventions, setShowInterventions] = useState(false);
  const [showPm, setShowPm] = useState(false);
  const [showWarehouseProcess, setShowWarehouseProcess] = useState(false);
  const [warehouseProcessQuery, setWarehouseProcessQuery] = useState('');
  const [warehouseProcessDateFrom, setWarehouseProcessDateFrom] = useState('');
  const [warehouseProcessDateTo, setWarehouseProcessDateTo] = useState('');
  const [warehouseProcessStatus, setWarehouseProcessStatus] = useState('all');
  const [warehouseProcessSort, setWarehouseProcessSort] = useState('newest');
  const [showWarehouseReturns, setShowWarehouseReturns] = useState(false);
  const [warehouseReturnsQuery, setWarehouseReturnsQuery] = useState('');
  const [warehouseReturnsDateFrom, setWarehouseReturnsDateFrom] = useState('');
  const [warehouseReturnsDateTo, setWarehouseReturnsDateTo] = useState('');
  const [warehouseReturnsSort, setWarehouseReturnsSort] = useState('newest');
  const [warehouseRevokeOpen, setWarehouseRevokeOpen] = useState(false);
  const [warehouseRevokeQuery, setWarehouseRevokeQuery] = useState('');
  const [warehouseRevokeDateFrom, setWarehouseRevokeDateFrom] = useState('');
  const [warehouseRevokeDateTo, setWarehouseRevokeDateTo] = useState('');
  const [warehouseRevokeSort, setWarehouseRevokeSort] = useState('newest');
  const [warehouseRevokeBusyId, setWarehouseRevokeBusyId] = useState('');
  const [shareRevokeBusy, setShareRevokeBusy] = useState(false);
  const [interventions, setInterventions] = useState([]);
  const [interventionsUiRev, setInterventionsUiRev] = useState(0);
  const [interventionsMonth, setInterventionsMonth] = useState(() => new Date().toISOString().slice(0, 7));
  const [interventionsStatus, setInterventionsStatus] = useState('all');
  const [interventionsTechnicianUserId, setInterventionsTechnicianUserId] = useState('all');
  const [interventionsBusy, setInterventionsBusy] = useState(false);
  const [interventionsError, setInterventionsError] = useState('');
  const [technicianInterventionsTab, setTechnicianInterventionsTab] = useState('tomorrow');
  const [showTechnicianInterventionsFilters, setShowTechnicianInterventionsFilters] = useState(false);
  const [technicianSeenSentAt, setTechnicianSeenSentAt] = useState('');
  const [planningAssignments, setPlanningAssignments] = useState({});
  const [completeModalOpen, setCompleteModalOpen] = useState(false);
  const [completeModalIntervention, setCompleteModalIntervention] = useState(null);
  const [completeModalSite, setCompleteModalSite] = useState(null);
  const [completeForm, setCompleteForm] = useState({ nhNow: '', doneDate: '' });
  const [completeFormError, setCompleteFormError] = useState('');
  const [nhModalOpen, setNhModalOpen] = useState(false);
  const [nhModalIntervention, setNhModalIntervention] = useState(null);
  const [nhModalSite, setNhModalSite] = useState(null);
  const [nhForm, setNhForm] = useState({ nhValue: '', readingDate: '' });
  const [nhFormError, setNhFormError] = useState('');
  const [technicianNhSiteUpdateOpen, setTechnicianNhSiteUpdateOpen] = useState(false);
  const [siteToDelete, setSiteToDelete] = useState(null);
  const [selectedSite, setSelectedSite] = useState(null);
  const [filterTechnician, setFilterTechnician] = useState('all');
  const [filterSite, setFilterSite] = useState('all');
  const [filterUrgency, setFilterUrgency] = useState([]);
  const [filterPmDate, setFilterPmDate] = useState('');
  const [vidangeInfoSite, setVidangeInfoSite] = useState(null);
  const [quarantineOpen, setQuarantineOpen] = useState(false);
  const [dataAnalysisOpen, setDataAnalysisOpen] = useState(false);
  const [nhPendingCount, setNhPendingCount] = useState(0);
  const [ticketNumber, setTicketNumber] = useState(1201);
  const [ticketLabel, setTicketLabel] = useState('');
  const [importBusy, setImportBusy] = useState(false);
  const [importProgress, setImportProgress] = useState(0);
  const [importStep, setImportStep] = useState('');
  const [consoleRmsImportBusy, setConsoleRmsImportBusy] = useState(false);
  const [consoleRmsImportProgress, setConsoleRmsImportProgress] = useState(0);
  const [consoleRmsImportStep, setConsoleRmsImportStep] = useState('');
  const [geCurativesImportBusy, setGeCurativesImportBusy] = useState(false);
  const [geCurativesImportProgress, setGeCurativesImportProgress] = useState(0);
  const [geCurativesImportStep, setGeCurativesImportStep] = useState('');
  const [geHistorySite, setGeHistorySite] = useState(null);
  const [gePickerOpen, setGePickerOpen] = useState(false);
  const [vidangesImportBusy, setVidangesImportBusy] = useState(false);
  const [vidangesImportProgress, setVidangesImportProgress] = useState(0);
  const [vidangesImportStep, setVidangesImportStep] = useState('');
  const [exportBusy, setExportBusy] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportStep, setExportStep] = useState('');
  const [pwaUpdate, setPwaUpdate] = useState({
    available: false,
    registration: null,
    requested: false,
    forced: false,
    badge: false,
    currentVersion: APP_VERSION,
    serverVersion: ''
  });
  const [bannerImage, setBannerImage] = useState('');
  const [siteForFiche, setSiteForFiche] = useState(null);
  const [ficheContext, setFicheContext] = useState(null);
  const [ficheOpenSource, setFicheOpenSource] = useState('');
  const [ficheFlowMode, setFicheFlowMode] = useState('');
  const [warehouseReturnsOpenMode, setWarehouseReturnsOpenMode] = useState('readonly');
  const [menuOpenVidanges, setMenuOpenVidanges] = useState(true);
  const [menuOpenHtc, setMenuOpenHtc] = useState(true);
  const [showHtcWarehouse, setShowHtcWarehouse] = useState(false);
  const [htcInitialTab, setHtcInitialTab] = useState('stock');
  const [htcInitialStockLoc, setHtcInitialStockLoc] = useState('entrepot');
  const [htcInitialStockFilter, setHtcInitialStockFilter] = useState('all');
  const [htcInitialMovementType, setHtcInitialMovementType] = useState('all');
  const [warehouseSection, setWarehouseSection] = useState('vidanges'); // dashboard magasinier : 'vidanges' | 'htc'
  const [finalizeBusy, setFinalizeBusy] = useState(false);
  const [hideProcessButtonsOverride, setHideProcessButtonsOverride] = useState(false);
  const [signatureTypedName, setSignatureTypedName] = useState('');
  const [signatureDrawnPng, setSignatureDrawnPng] = useState('');
  const [ficheHistory, setFicheHistory] = useState([]);
  const [kpiFiches, setKpiFiches] = useState([]);
  const [ficheHistoryBusy, setFicheHistoryBusy] = useState(false);
  const [authUser, setAuthUser] = useState(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [users, setUsers] = useState([]);
  const [usersBusy, setUsersBusy] = useState(false);
  const [usersError, setUsersError] = useState('');
  const [showUsersModal, setShowUsersModal] = useState(false);
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [showPresenceModal, setShowPresenceModal] = useState(false);
  const [presenceSessions, setPresenceSessions] = useState([]);
  const [presenceTab, setPresenceTab] = useState('history');
  const [auditLogs, setAuditLogs] = useState([]);
  const [auditBusy, setAuditBusy] = useState(false);
  const [auditError, setAuditError] = useState('');
  const [auditUserId, setAuditUserId] = useState('');
  const [auditFrom, setAuditFrom] = useState('');
  const [auditTo, setAuditTo] = useState('');
  const [auditQuery, setAuditQuery] = useState('');
  const [accountForm, setAccountForm] = useState({ password: '', confirm: '' });
  const [accountError, setAccountError] = useState('');
  const [accountSaving, setAccountSaving] = useState(false);
  const [userFormId, setUserFormId] = useState(null);
  const siteFormAnchorRef = useRef(null);
  const [pendingFicheSite, setPendingFicheSite] = useState(null);
  const presenceLastPingAtRef = useRef(0);
  const lastActivityRef = useRef(Date.now());
  const autoLogoutRef = useRef(null);
  const [userForm, setUserForm] = useState({ email: '', role: 'viewer', zone: 'BZV/POOL', technicianName: '', password: '' });
  const [userFormError, setUserFormError] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [inactivityWarningOpen, setInactivityWarningOpen] = useState(false);
  const [inactivitySecondsLeft, setInactivitySecondsLeft] = useState(0);
  const [calendarZone, setCalendarZone] = useState('ALL');
  const [interventionsZone, setInterventionsZone] = useState('ALL');
  const [historyZone, setHistoryZone] = useState('ALL');
  const [dashboardZone, setDashboardZone] = useState('ALL');
  const [techCalendarMonth, setTechCalendarMonth] = useState(() => new Date().toISOString().slice(0, 7));
  const [techSelectedDate, setTechSelectedDate] = useState('');
  const [techSelectedDayEvents, setTechSelectedDayEvents] = useState([]);
  const [showTechDayDetailsModal, setShowTechDayDetailsModal] = useState(false);
  const [tabId] = useState(() => {
    try {
      return crypto.randomUUID();
    } catch (e) {
      return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    }
  });
  const [dashboardMonth, setDashboardMonth] = useState(() => new Date().toISOString().slice(0, 7));
  const [dashboardDetails, setDashboardDetails] = useState({ open: false, title: '', kind: '', items: [] });
  const [historyQuery, setHistoryQuery] = useState('');
  const [historyDateFrom, setHistoryDateFrom] = useState('');
  const [historyDateTo, setHistoryDateTo] = useState('');
  const [historyStatus, setHistoryStatus] = useState('all');
  const [historyInterventionStatus, setHistoryInterventionStatus] = useState('all');
  const [historySort, setHistorySort] = useState('newest');
  const [pmMonth, setPmMonth] = useState(() => new Date().toISOString().slice(0, 7));
  const [pmMonthId, setPmMonthId] = useState('');
  const [pmMonths, setPmMonths] = useState([]);
  const [pmItems, setPmItems] = useState([]);
  const [pmImports, setPmImports] = useState([]);
  const [pmDashboard, setPmDashboard] = useState(null);
  const [pmBusy, setPmBusy] = useState(false);
  const [pmError, setPmError] = useState('');
  const [pmNotice, setPmNotice] = useState('');
  const [pmNocProgress, setPmNocProgress] = useState(0);
  const [pmNocStep, setPmNocStep] = useState('');
  const [pmClientProgress, setPmClientProgress] = useState(0);
  const [pmClientStep, setPmClientStep] = useState('');
  const [pmClientCompare, setPmClientCompare] = useState(null);
  const [pmGlobalProgress, setPmGlobalProgress] = useState(0);
  const [pmGlobalStep, setPmGlobalStep] = useState('');
  const [pmGlobalCompare, setPmGlobalCompare] = useState(null);
  const [pmRetiredSites, setPmRetiredSites] = useState(null);
  const [urgentRetiredMonthsMap, setUrgentRetiredMonthsMap] = useState({});
  const [urgentRetiredMonthsLoading, setUrgentRetiredMonthsLoading] = useState(false);
  const [pmResetBusy, setPmResetBusy] = useState(false);
  const [pmFilterState, setPmFilterState] = useState('all');
  const [pmFilterType, setPmFilterType] = useState('all');
  const [pmFilterZone, setPmFilterZone] = useState('all');
  const [pmFilterFrom, setPmFilterFrom] = useState('');
  const [pmFilterTo, setPmFilterTo] = useState('');
  const [pmFilterReprog, setPmFilterReprog] = useState('all');
  const [pmSearch, setPmSearch] = useState('');
  const [pmReprogExportDate, setPmReprogExportDate] = useState('');
  const [pmDetails, setPmDetails] = useState({ open: false, title: '', items: [] });
  const [pmRejectedModalOpen, setPmRejectedModalOpen] = useState(false);
  const [pmRejectedDateFilter, setPmRejectedDateFilter] = useState('');
  const [pmReprogOpen, setPmReprogOpen] = useState(false);
  const [pmReprogItem, setPmReprogItem] = useState(null);
  const [pmReprogForm, setPmReprogForm] = useState({ date: '', status: '', reason: '' });
  const [pmReprogError, setPmReprogError] = useState('');
  const [pmReprogSaving, setPmReprogSaving] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [calendarHolidays, setCalendarHolidays] = useState([]);
  const [calendarHolidaysBusy, setCalendarHolidaysBusy] = useState(false);
  const [calendarHolidaysError, setCalendarHolidaysError] = useState('');
  const [calendarSendTechUserId, setCalendarSendTechUserId] = useState('');
  const [pmSendTechUserId, setPmSendTechUserId] = useState('');
  const [pmSendBusy, setPmSendBusy] = useState(false);
  const [pmAssignments, setPmAssignments] = useState([]);
  const [pmAssignmentsBusy, setPmAssignmentsBusy] = useState(false);
  const [pmAssignmentsError, setPmAssignmentsError] = useState('');
  const [basePlanBaseRows, setBasePlanBaseRows] = useState([]);
  const [basePlanPreview, setBasePlanPreview] = useState([]);
  const [basePlanTargetMonth, setBasePlanTargetMonth] = useState('');
  const [basePlanErrors, setBasePlanErrors] = useState([]);
  const [basePlanBusy, setBasePlanBusy] = useState(false);
  const [basePlanProgress, setBasePlanProgress] = useState(0);
  const [showDayDetailsModal, setShowDayDetailsModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedDayEvents, setSelectedDayEvents] = useState([]);
  const [isBatchFiche, setIsBatchFiche] = useState(false);
  const [batchFicheSites, setBatchFicheSites] = useState([]);
  const [batchFicheIndex, setBatchFicheIndex] = useState(0);
  const [pmSitesItems, setPmSitesItems] = useState([]);
  const [showColisKits, setShowColisKits] = useState(false);
  const [colisKitsGenerating, setColisKitsGenerating] = useState(false);
  const [colisKitsResult, setColisKitsResult] = useState(null);
  const [showStockConsumables, setShowStockConsumables] = useState(false);
  const [stockMovements, setStockMovements] = useState([]);
  const [stockSummary, setStockSummary] = useState({});
  const [stockByGen, setStockByGen] = useState({});
  const [stockGeneratorTypes, setStockGeneratorTypes] = useState([]);
  const [stockScopeZone, setStockScopeZone] = useState(null);
  const [stockBusy, setStockBusy] = useState(false);
  const [formData, setFormData] = useState({
    nameSite: '',
    idSite: '',
    technician: '',
    generateur: '',
    capacite: '',
    kitVidange: '',
    nh1DV: '',
    dateDV: '',
    nh2A: '',
    dateA: '',
    retired: false
  });

  const currentRole = authUser?.role || 'viewer';
  const isAdmin = currentRole === 'admin';
  const isTechnician = currentRole === 'technician';
  const isManager = currentRole === 'manager';
  const isManagerBzvPool = currentRole === 'manager_bzv_pool';
  const isController = currentRole === 'controller' || currentRole === 'viewer';
  const isFieldSupervisor = currentRole === 'field_supervisor';
  const isViewer = isController || isFieldSupervisor;
  const isWarehouse = currentRole === 'warehouse';
  const isAnyManager = isManager || isManagerBzvPool;
  const authZone = String(authUser?.zone || '').trim();
  const isSuperAdmin = isAdmin && authZone === 'BZV/POOL';
  const canManagerVidangeActions = isSuperAdmin || isManagerBzvPool || (isManager && (String(authZone).trim().toUpperCase() === 'PNR/KOUILOU' || String(authZone).trim().toUpperCase() === 'UPCN'));
  const showZoneFilter = Boolean(isController || isSuperAdmin || isManagerBzvPool);
  const managerZoneLock = ((isManager || isFieldSupervisor) && authZone) ? authZone : '';
  const canWriteSites = isAdmin;
  const canWarehouseCheck = isWarehouse || isAdmin || isAnyManager;
  const canWarehouseRevoke = isWarehouse || isAdmin || isAnyManager;
  const canImportSites = isAdmin;
  const canExportExcel = isAdmin || isController || isFieldSupervisor;
  const canExportSites = canExportExcel && !isTechnician;
  const canReset = isAdmin;
  const canGenerateFiche = isAdmin || isAnyManager;
  const canMarkCompleted = isAdmin || isAnyManager || isTechnician;
  const canManageUsers = isAdmin;
  const canUseInterventions = isAdmin || isAnyManager || isWarehouse || isTechnician || isController || isFieldSupervisor;
  const canUsePm = isAdmin || isAnyManager || isController || isFieldSupervisor;

  // Visibilité des sections du menu vertical : une section n'apparaît que si
  // au moins un de ses items est visible pour le rôle courant.
  const menuSectionData = isAdmin || isAnyManager || canExportSites;
  const menuSectionNh = !isWarehouse && (isTechnician || isAnyManager || isAdmin);
  const menuSectionInterventions = !isWarehouse || canUseInterventions;
  const menuSectionPm = canUsePm;
  const menuSectionWarehouse = isAdmin || isWarehouse || (canManagerVidangeActions && !isManagerBzvPool);
  const menuSectionHtc = isWarehouse || isAdmin || isFieldSupervisor || isTechnician;
  const menuSectionAdmin = isAdmin || !DISABLE_PRESENCE_FEATURE;

  const zonalWarehousePresent = useMemo(() => {
    const zone = String(authZone || '').trim();
    const arr = Array.isArray(users) ? users : [];
    return arr.some(
      (u) => u && String(u.role || '') === 'warehouse' && String(u.zone || '').trim() === zone && !(u.disabledAt || u.disabled_at)
    );
  }, [users, authZone]);

  const isClosedInterventionStatus = (status) => {
    const st = String(status || '').trim().toLowerCase();
    return st === 'done' || st === 'non_fait';
  };

  const getBrazzavilleTodayYmd = () => {
    try {
      return new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Africa/Brazzaville',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).format(new Date());
    } catch {
      return new Date().toISOString().slice(0, 10);
    }
  };

  const openVidangeFormForSite = (site, chosenIntervention = null) => {
    if (site?.retired) {
      alert('Site retiré : vidange bloquée.');
      return;
    }
    setSelectedSite(site);
    setEditSiteFormMode('vidange');
    setVidangeChosenIntervention(chosenIntervention);
    // Pré-remplissage métier : le compteur de vidange attendu = la PROJECTION
    // (nh_estimated ≈ compteur physique à J), pas l'ancienne baseline nh1_dv —
    // sinon un oubli de saisie soumet une valeur obsolète et déclenche les
    // gardes de cohérence. La date = aujourd'hui (vidange faite maintenant ;
    // une date passée reste saisissable → confirmation rétro-active).
    const projected = Number(site.nhEstimated);
    setFormData({
      nameSite: site.nameSite,
      idSite: site.idSite,
      technician: site.technician,
      generateur: site.generateur,
      capacite: site.capacite,
      kitVidange: site.kitVidange,
      nh1DV: Number.isFinite(projected) && projected > 0
        ? String(Math.trunc(projected))
        : String(site.nh2A ?? site.nh1DV ?? ''),
      dateDV: ymdInTimeZone(new Date(), 'Africa/Brazzaville'),
      nh2A: site.nh2A,
      dateA: site.dateA,
      retired: site.retired
    });
    setShowEditForm(true);
    setTimeout(() => {
      siteFormAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
  };

  const loadPendingInterventionsForSite = async (siteId) => {
    const data = await apiFetchJson(
      `/api/interventions?siteId=${encodeURIComponent(String(siteId))}&includeOpen=1`,
      { method: 'GET' }
    );
    const rows = Array.isArray(data?.interventions) ? data.interventions : [];
    return rows
      .filter((it) => it && String(it.siteId) === String(siteId))
      .filter((it) => !isClosedInterventionStatus(it?.status))
      .slice()
      .sort((a, b) => String(a?.plannedDate || '').localeCompare(String(b?.plannedDate || '')));
  };

  // Tri par pertinence des interventions ouvertes à clôturer : le type EPV du
  // prochain passage attendu d'abord, puis la date la plus proche d'aujourd'hui.
  // Les records obsolètes d'anciennes campagnes restent visibles mais en bas.
  const sortVidangeInterventionChoices = (items, site) => {
    const today = ymdInTimeZone(new Date(), 'Africa/Brazzaville');
    const nextType = String(getNextPendingEpvForSite(site)?.epvType || '')
      .trim()
      .toUpperCase();
    const ms = (d) => {
      const m = String(d || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
      return m ? Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : NaN;
    };
    const t0 = ms(today);
    return (Array.isArray(items) ? items : [])
      .slice()
      .sort((a, b) => {
        const ta = String(a?.epvType || '').trim().toUpperCase() === nextType ? 0 : 1;
        const tb = String(b?.epvType || '').trim().toUpperCase() === nextType ? 0 : 1;
        if (ta !== tb) return ta - tb;
        const da = Math.abs((ms(a?.plannedDate) || t0) - t0);
        const db = Math.abs((ms(b?.plannedDate) || t0) - t0);
        if (da !== db) return da - db;
        return String(a?.plannedDate || '').localeCompare(String(b?.plannedDate || ''));
      });
  };

  const vidangeChoiceBadge = (plannedDate) => {
    const d = String(plannedDate || '').slice(0, 10);
    const today = ymdInTimeZone(new Date(), 'Africa/Brazzaville');
    if (!d) return null;
    if (d === today) return { label: "AUJOURD'HUI", cls: 'bg-green-100 text-green-800 border-green-200' };
    if (d < today) {
      const monthStart = `${today.slice(0, 7)}-01`;
      return d < monthStart
        ? { label: 'ANCIENNE CAMPAGNE', cls: 'bg-gray-100 text-gray-600 border-gray-300' }
        : { label: 'EN RETARD', cls: 'bg-red-100 text-red-800 border-red-200' };
    }
    return { label: 'À VENIR', cls: 'bg-sky-100 text-sky-800 border-sky-200' };
  };

  const handleStartManagerVidange = async (site) => {
    if (!site?.id) return;
    if (site?.retired) {
      alert('Site retiré : vidange bloquée.');
      return;
    }

    setVidangeInterventionChoiceOpen(false);
    setVidangeInterventionChoiceSite(null);
    setVidangeInterventionChoiceItems([]);
    setVidangeInterventionChoiceError('');
    setVidangeInterventionChoiceBusy(true);
    try {
      const pending = await loadPendingInterventionsForSite(site.id);
      if (pending.length <= 1) {
        openVidangeFormForSite(site, pending[0] || null);
        return;
      }

      const sorted = sortVidangeInterventionChoices(pending, site);
      setVidangeInterventionChoiceSite(site);
      setVidangeInterventionChoiceItems(sorted);
      // Pré-sélection du candidat le plus probable (type EPV attendu + date
      // la plus proche) — l'utilisateur peut toujours changer.
      setVidangeChosenIntervention(sorted[0] || null);
      setVidangeInterventionChoiceOpen(true);
    } catch (e) {
      setVidangeInterventionChoiceError(e?.message || 'Erreur serveur.');
    } finally {
      setVidangeInterventionChoiceBusy(false);
    }
  };

  const handleManagerCompleteVidange = async () => {
    if (!formData.nh1DV || !formData.dateDV) {
      alert('Veuillez remplir NH1 DV et Date DV');
      return;
    }

    try {
      const site = selectedSite;
      if (!site?.id) {
        alert('Site introuvable.');
        return;
      }
      if (site?.retired) {
        alert('Site retiré : vidange bloquée.');
        return;
      }

      const chosen = vidangeChosenIntervention && String(vidangeChosenIntervention?.siteId || '') === String(site.id) ? vidangeChosenIntervention : null;
      let interventionId = chosen?.id ? String(chosen.id) : '';
      let chosenPlannedDate = chosen?.plannedDate ? String(chosen.plannedDate).slice(0, 10) : '';
      let chosenEpvType = String(chosen?.epvType || '').trim();

      if (!interventionId) {
        let pending = [];
        try {
          pending = await loadPendingInterventionsForSite(site.id);
        } catch {}

        if (pending.length > 0) {
          alert('Veuillez sélectionner l\'intervention à clôturer.');
          const sorted = sortVidangeInterventionChoices(pending, site);
          setVidangeInterventionChoiceSite(site);
          setVidangeInterventionChoiceItems(sorted);
          setVidangeChosenIntervention(sorted[0] || null);
          setVidangeInterventionChoiceOpen(true);
          return;
        }

        const next = getNextPendingEpvForSite(site);
        chosenPlannedDate = String(next?.plannedDate || '').slice(0, 10);
        chosenEpvType = String(next?.epvType || '').trim() || 'EPV1';

        if (!/^\d{4}-\d{2}-\d{2}$/.test(chosenPlannedDate)) {
          alert('Date EPV (planification) introuvable pour ce site.');
          return;
        }

        const ok = window.confirm(
          `Aucune intervention planifiée trouvée pour ce site.\n\nCréer une intervention puis effectuer la vidange ?\n\nSite: ${site?.nameSite || ''}\nType: ${chosenEpvType}\nDate planifiée: ${chosenPlannedDate}`
        );
        if (!ok) return;

        const created = await apiFetchJson('/api/interventions', {
          method: 'POST',
          body: JSON.stringify({
            siteId: String(site.id),
            plannedDate: chosenPlannedDate,
            epvType: chosenEpvType,
            technicianName: String(site?.technician || '').trim(),
            status: 'planned'
          })
        });
        interventionId = String(created?.intervention?.id || '').trim();
      } else {
        const ok = window.confirm(
          `Confirmer l'action "Effectuer une vidange" ?\n\nSite: ${site?.nameSite || ''}\nType: ${chosenEpvType || ''}\nDate planifiée: ${chosenPlannedDate || ''}`
        );
        if (!ok) return;
      }

      const doneDate = String(formData.dateDV || '').slice(0, 10);
      const nhNow = Number(String(formData.nh1DV || '').trim());
      if (!/^\d{4}-\d{2}-\d{2}$/.test(doneDate)) {
        alert('Date DV invalide.');
        return;
      }
      if (!Number.isFinite(nhNow)) {
        alert('NH1 DV invalide.');
        return;
      }

      if (!interventionId) {
        alert('Intervention introuvable.');
        return;
      }

      let completed = false;
      await runOp(`Vidange du site "${site?.nameSite || ''}"…`, async () => {
        const postVidange = (extra = {}) =>
          apiFetchJson(`/api/interventions/${interventionId}/complete`, {
            method: 'POST',
            body: JSON.stringify({ doneDate, nhNow, ...extra })
          });
        try {
          await postVidange();
        } catch (err) {
          const code = err?.data?.code;
          if (code === 'nh_below_dv') {
            const okRebase = window.confirm(
              `${err?.data?.error || err.message}\n\nConfirmer le changement de compteur/générateur ?\n` +
                `La vidange rebasera NH1 DV = ${Number(nhNow)}H (ancien NH1 DV : ${Number(err?.data?.nh1Dv)}H).`
            );
            if (!okRebase) return;
            await postVidange({ allowRebase: true });
          } else if (code === 'retro_vidange') {
            const okRetro = window.confirm(
              `${err?.data?.error || err.message}\n\n` +
                `Le site possède un relevé réel plus récent (${Number(err?.data?.lastNh2A)}H le ${String(err?.data?.lastDateA || '')}).\n` +
                `NH1 DV sera rebasé à ${Number(nhNow)}H au ${String(doneDate)}, ` +
                `et le dernier relevé réel sera conservé comme état actuel (le compteur ne peut pas reculer).\n\n` +
                `Confirmer la vidange rétroactive ?`
            );
            if (!okRetro) return;
            await postVidange({ allowRetro: true });
          } else if (code === 'counter_regress') {
            const okRegress = window.confirm(
              `${err?.data?.error || err.message}\n\n` +
                `Le compteur saisi est inférieur au dernier relevé connu — possible erreur de saisie, ` +
                `ou relevé précédent erroné. La valeur saisie remplacera l'état actuel.\n\n` +
                `Confirmer ce compteur ?`
            );
            if (!okRegress) return;
            await postVidange({ allowCounterRegress: true });
          } else if (code === 'counter_conflict') {
            alert(`${err?.data?.error || err.message}`);
            return;
          } else {
            throw err;
          }
        }

        await loadData();
        await loadFicheHistory();
        await loadInterventions();
        bumpInterventionsUiRev();
        completed = true;
      });
      if (!completed) return;

      setShowEditForm(false);
      setSelectedSite(null);
      setEditSiteFormMode('full');
      setVidangeChosenIntervention(null);
      setFormData({ nameSite: '', idSite: '', technician: '', generateur: '', capacite: '', kitVidange: '', nh1DV: '', dateDV: '', nh2A: '', dateA: '', retired: false });
      alert('✅ Vidange effectuée.');
    } catch (e) {
      alert(e?.message || 'Erreur serveur.');
    }
  };

  const closeFicheModal = () => {
    setTicketLabel('');
    setShowFicheModal(false);
    setSiteForFiche(null);
    setBannerImage('');
    setFicheContext(null);
    setSignatureTypedName('');
    setSignatureDrawnPng('');
    setIsBatchFiche(false);
    setBatchFicheSites([]);
    setBatchFicheIndex(0);
    setFicheOpenSource('');
    setFicheFlowMode('');
    setHideProcessButtonsOverride(false);
    setFinalizeBusy(false);
  };

  const getWarehouseFlowState = (fiche) => {
    const flow = String(fiche?.warehouseFlowStatus || '').trim();
    if (flow) return flow;
    const status = String(fiche?.status || '').trim();
    if (status === 'Envoyée au magasin' || status === 'Contrôle magasin') return 'pending';
    return '';
  };

  const isWarehousePendingFiche = (fiche) => {
    const flow = getWarehouseFlowState(fiche);
    return flow === 'pending' || flow === 'reopened';
  };

  const isWarehouseFinalizedFiche = (fiche) => getWarehouseFlowState(fiche) === 'finalized';

  const isFinalizedFiche = (fiche) => {
    if (isWarehouseFinalizedFiche(fiche)) return true;
    const st = String(fiche?.status || '').trim();
    const tkt = String(fiche?.ticketNumber || '').trim();
    if (st === 'En attente' && tkt.length > 0) return true;
    return false;
  };

  const warehouseProcessCount = useMemo(() => {
    const list = Array.isArray(ficheHistory) ? ficheHistory : [];
    return list
      .filter((f) => f && isWarehousePendingFiche(f))
      .filter((f) => !managerZoneLock || String(f?.zone || '').trim() === managerZoneLock)
      .length;
  }, [ficheHistory, managerZoneLock]);

  const warehouseReturnsCount = useMemo(() => {
    const list = Array.isArray(ficheHistory) ? ficheHistory : [];
    return list
      .filter((f) => f && isWarehouseFinalizedFiche(f))
      .filter((f) => !managerZoneLock || String(f?.zone || '').trim() === managerZoneLock)
      .length;
  }, [ficheHistory, managerZoneLock]);

  const prevDoneInterventionsRef = useRef(new Set());

  const interventionsPollQuery = useMemo(() => {
    if (!(isAdmin || isAnyManager)) return '';
    if (!authUser?.id) return '';
    if (!showInterventions) return '';

    const { from, to } = (() => {
      const base = String(interventionsMonth || '').trim();
      const m = base.match(/^(\d{4})-(\d{2})$/);
      const yyyyMm = m ? base : new Date().toISOString().slice(0, 7);
      const fromYmd = `${yyyyMm}-01`;
      const dt = new Date(`${fromYmd}T00:00:00Z`);
      dt.setUTCMonth(dt.getUTCMonth() + 1);
      dt.setUTCDate(0);
      const toYmd = dt.toISOString().slice(0, 10);
      return { from: fromYmd, to: toYmd };
    })();

    const qs = new URLSearchParams({ from, to });
    if (interventionsStatus && interventionsStatus !== 'all') {
      qs.set('status', String(interventionsStatus));
    }
    if (interventionsTechnicianUserId && interventionsTechnicianUserId !== 'all') {
      qs.set('technicianUserId', String(interventionsTechnicianUserId));
    }
    return qs.toString();
  }, [isAdmin, isAnyManager, authUser?.id, showInterventions, interventionsMonth, interventionsStatus, interventionsTechnicianUserId]);

  // Centre de notifications : tout module peut émettre des toasts via
  // utils/feedback (toast.*, toastAlert, startOperation) — rendu <ToastStack/>.
  useEffect(() => {
    const apply = (prev, evt) => {
      if (evt.type === 'add') return [...prev, evt.toast].slice(-6);
      if (evt.type === 'update') return prev.map((t) => (t.id === evt.id ? { ...t, ...evt.patch } : t));
      if (evt.type === 'dismiss') return prev.filter((t) => t.id !== evt.id);
      return prev;
    };
    return subscribeToasts((evt) => setToasts((prev) => apply(prev, evt)));
  }, []);

  useEffect(() => {
    if (!interventionsPollQuery) return;

    let disposed = false;

    const tick = async () => {
      if (disposed) return;
      try {
        const data = await apiFetchJson(`/api/interventions?${interventionsPollQuery}`, { method: 'GET' });
        const nextList = Array.isArray(data?.interventions) ? data.interventions : [];
        setInterventions(nextList);

        const done = nextList
          .filter((it) => String(it?.status || '') === 'done')
          .slice(0, 50);

        for (const it of done) {
          const k = String(it?.id || '');
          if (!k) continue;
          if (prevDoneInterventionsRef.current.has(k)) continue;
          prevDoneInterventionsRef.current.add(k);
        }
      } catch {
        // ignore
      }
    };

    tick();
    const id = window.setInterval(tick, 60 * 1000);
    return () => {
      disposed = true;
      window.clearInterval(id);
    };
  }, [interventionsPollQuery, sites]);

  // --- Synchro inter-utilisateurs (KPI dashboard, tuiles, badges) ---
  // Chaque écriture serveur (vidange technicien, MAJ NH, imports, fiches…)
  // bump `last_updated_at` → /api/meta/version. Quand la version change,
  // on recharge les jeux de données qui alimentent les compteurs — sinon
  // l'écran d'un autre rôle restait figé sur les données du login.
  const dataVersionRef = useRef('');
  const pendingVersionRef = useRef('');
  const reloadTimerRef = useRef(null);
  useEffect(() => {
    if (!authUser?.email) return;
    let disposed = false;
    let inFlight = false;

    const tick = async () => {
      if (disposed || inFlight) return;
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
      inFlight = true;
      try {
        const data = await apiFetchJson('/api/meta/version', { method: 'GET' });
        if (disposed) return;
        const v = String(data?.version || '');
        if (!v) return;
        if (v === dataVersionRef.current) return;
        const isFirst = !dataVersionRef.current;
        if (isFirst) { dataVersionRef.current = v; return; } // état initial déjà frais
        pendingVersionRef.current = v;
        // Debounce 10s : les écritures métier arrivent souvent en rafale (imports,
        // batchs) et bump la version à chaque ligne — un seul reload après la
        // rafale au lieu d'un reload sites+fiches+interventions par bump
        // (~5k lignes lues × nb clients connectés × nb bumps).
        if (reloadTimerRef.current) return;
        reloadTimerRef.current = setTimeout(async () => {
          reloadTimerRef.current = null;
          if (disposed) return;
          if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
          try {
            await Promise.allSettled([loadData(), loadFicheHistory(), loadInterventions()]);
            try { await loadNhQuarantineCount?.(); } catch { /* ignore */ }
            bumpInterventionsUiRev();
            dataVersionRef.current = pendingVersionRef.current;
          } catch {
            // non consommé → re-tenté au prochain tick
          }
        }, 10000);
      } catch {
        // erreur transitoire → re-tenté au prochain tick
      } finally {
        inFlight = false;
      }
    };

    tick();
    const id = window.setInterval(tick, 60 * 1000);
    const onVis = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') tick();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      disposed = true;
      window.clearInterval(id);
      if (reloadTimerRef.current) {
        clearTimeout(reloadTimerRef.current);
        reloadTimerRef.current = null;
      }
      document.removeEventListener('visibilitychange', onVis);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authUser?.email]);


  const apiFetchJson = async (path, init = {}) => {
    const res = await fetch(path, {
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...(init.headers || {})
      },
      ...init
    });

    const rawText = await res.text().catch(() => '');
    const data = (() => {
      try {
        return rawText ? JSON.parse(rawText) : {};
      } catch {
        return {};
      }
    })();
    if (!res.ok) {
      const fallbackMsg = String((data && (data.error || data.message)) || rawText || res.statusText || 'Erreur serveur.').trim();
      const msg =
        res.status === 429
          ? 'Trop de requêtes (429). Merci de patienter quelques secondes puis de réessayer.'
          : fallbackMsg;
      const err = new Error(msg);
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  };

  const handleLogin = (e) => {
    if (e?.preventDefault) e.preventDefault();

    const email = String(loginEmail || '').trim();
    const password = String(loginPassword || '');

    setLoginError('');

    if (!email) {
      setLoginError('Veuillez saisir votre email.');
      return;
    }
    if (!password) {
      setLoginError('Veuillez saisir le mot de passe.');
      return;
    }

    (async () => {
      try {
        const data = await apiFetchJson('/api/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email, password })
        });

        if (data?.user?.email) {
          setAuthUser(data.user);
          setLoginError('');
          lastActivityRef.current = Date.now();
          try { localStorage.setItem(INACTIVITY_STORAGE_KEY, String(Date.now())); } catch {}

          try {
            await loadData();
          } catch {
            // ignore
          }
          try {
            await loadFicheHistory();
          } catch {
            // ignore
          }
          try {
            await loadInterventions(interventionsMonth, 'all', 'all');
          } catch {
            // ignore
          }
          try {
            if (data?.user?.role === 'technician') {
              await loadPmAssignments(interventionsMonth);
            }
          } catch {
            // ignore
          }
        } else {
          setLoginError('Email ou mot de passe incorrect.');
        }
      } catch (err) {
        setLoginError(err?.message || 'Erreur serveur.');
      }
    })();
  };

  const handleAutoLogout = () => {
    setShowUsersModal(false);
    setShowAccountModal(false);
    setShowPresenceModal(false);
    setShowCalendar(false);
    setShowHistory(false);
    setShowFicheModal(false);
    setShowInterventions(false);
    setShowPm(false);
    setInactivityWarningOpen(false);

    setAuthUser(null);
    setSites([]);
    setFicheHistory([]);
    setKpiFiches([]);
    setInterventions([]);
    setPmAssignments([]);
    lastActivityRef.current = 0;
    // loginEmail et loginPassword intentionnellement conservés pour la reconnexion rapide
    setLoginError('');
    try { localStorage.removeItem(INACTIVITY_STORAGE_KEY); } catch {}

    (async () => {
      try {
        await apiFetchJson('/api/auth/logout', { method: 'POST' });
      } catch {
        // ignore
      }
    })();
  };

  const handleLogout = () => {
    setShowUsersModal(false);
    setShowAccountModal(false);
    setShowPresenceModal(false);
    setShowCalendar(false);
    setShowHistory(false);
    setShowFicheModal(false);
    setShowInterventions(false);
    setShowPm(false);

    setAuthUser(null);
    setSites([]);
    setFicheHistory([]);
    setKpiFiches([]);
    setInterventions([]);
    setPmAssignments([]);
    lastActivityRef.current = 0;

    setLoginEmail('');
    setLoginPassword('');
    setLoginError('');

    (async () => {
      try {
        await apiFetchJson('/api/auth/logout', { method: 'POST' });
      } catch {
        // ignore
      }
    })();
  };

  // Maintenir autoLogoutRef à jour pour éviter les closures périmées
  useEffect(() => {
    autoLogoutRef.current = handleAutoLogout;
  });

  // Surveillance inactivité : déconnexion automatique après INACTIVITY_TIMEOUT_MS
  useEffect(() => {
    if (!authUser) {
      setInactivityWarningOpen(false);
      return;
    }

    // Reset activity timestamp on new session to prevent immediate auto-logout
    const now = Date.now();
    lastActivityRef.current = now;
    try { localStorage.setItem(INACTIVITY_STORAGE_KEY, String(now)); } catch {}

    const EVENTS = ['mousemove', 'keydown', 'click', 'touchstart', 'scroll', 'pointerdown'];

    const resetActivity = () => {
      const now = Date.now();
      lastActivityRef.current = now;
      try { localStorage.setItem(INACTIVITY_STORAGE_KEY, String(now)); } catch {}
      setInactivityWarningOpen(false);
    };

    EVENTS.forEach((ev) => document.addEventListener(ev, resetActivity, { passive: true }));

    const interval = setInterval(() => {
      const idle = Date.now() - lastActivityRef.current;
      if (idle >= INACTIVITY_TIMEOUT_MS) {
        autoLogoutRef.current?.();
      } else if (idle >= INACTIVITY_TIMEOUT_MS - INACTIVITY_WARNING_MS) {
        const secsLeft = Math.max(0, Math.ceil((INACTIVITY_TIMEOUT_MS - idle) / 1000));
        setInactivitySecondsLeft(secsLeft);
        setInactivityWarningOpen(true);
      } else {
        setInactivityWarningOpen(false);
      }
    }, 1000);

    // Reprise en premier plan (PWA mobile/desktop)
    const handleVisibility = () => {
      if (document.hidden) return;
      const stored = Number(localStorage.getItem(INACTIVITY_STORAGE_KEY) || 0) || 0;
      const lastTs = Math.max(lastActivityRef.current, stored);
      if (Date.now() - lastTs >= INACTIVITY_TIMEOUT_MS) {
        autoLogoutRef.current?.();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      EVENTS.forEach((ev) => document.removeEventListener(ev, resetActivity));
      document.removeEventListener('visibilitychange', handleVisibility);
      clearInterval(interval);
    };
  }, [authUser?.id]);

  // Compte à rebours dans la modale d'avertissement
  useEffect(() => {
    if (!inactivityWarningOpen) return;
    const t = setInterval(() => {
      const idle = Date.now() - lastActivityRef.current;
      const secsLeft = Math.max(0, Math.ceil((INACTIVITY_TIMEOUT_MS - idle) / 1000));
      setInactivitySecondsLeft(secsLeft);
      if (secsLeft <= 0) autoLogoutRef.current?.();
    }, 1000);
    return () => clearInterval(t);
  }, [inactivityWarningOpen]);

  const safeSetAppBadge = async (count) => {
    try {
      if (!('setAppBadge' in navigator)) return;
      const c = Number(count || 0);
      if (c > 0) {
        await navigator.setAppBadge(c);
        return;
      }
      if ('clearAppBadge' in navigator) {
        await navigator.clearAppBadge();
      }
    } catch {
    }
  };

  const base64UrlToUint8Array = (b64url) => {
    const src = String(b64url || '').trim();
    if (!src) return null;
    try {
      const padding = '='.repeat((4 - (src.length % 4)) % 4);
      const base64 = (src + padding).replace(/-/g, '+').replace(/_/g, '/');
      const raw = atob(base64);
      const out = new Uint8Array(raw.length);
      for (let i = 0; i < raw.length; i += 1) out[i] = raw.charCodeAt(i);
      return out;
    } catch {
      return null;
    }
  };

  const pmSitesItemsKeyRef = useRef('');
  const pmSitesItemsBusyRef = useRef(false);

  useEffect(() => {
    (async () => {
      try {
        const role = String(authUser?.role || '').trim();
        const canRead = role === 'admin' || role === 'manager' || role === 'manager_bzv_pool' || role === 'controller' || role === 'field_supervisor' || role === 'viewer';
        if (!canRead) {
          setPmSitesItems([]);
          pmSitesItemsKeyRef.current = '';
          return;
        }

        const month = String(pmMonth || new Date().toISOString().slice(0, 7)).trim();
        if (!/^\d{4}-\d{2}$/.test(month)) return;

        const monthId = pmMonthId || (await ensurePmMonth(month));
        if (!monthId) return;

        if (!pmMonthId) setPmMonthId(monthId);

        const key = `${month}|${monthId}`;
        if (pmSitesItemsKeyRef.current === key) return;
        if (pmSitesItemsBusyRef.current) return;

        pmSitesItemsBusyRef.current = true;
        const data = await apiFetchJson(`/api/pm/months/${monthId}/items`, { method: 'GET' });
        setPmSitesItems(Array.isArray(data?.items) ? data.items : []);
        pmSitesItemsKeyRef.current = key;
      } catch {
        setPmSitesItems([]);
      } finally {
        pmSitesItemsBusyRef.current = false;
      }
    })();
  }, [authUser?.id, authUser?.role, pmMonth, pmMonthId]);

  const loadCalendarHolidays = async (year) => {
    setCalendarHolidaysBusy(true);
    setCalendarHolidaysError('');
    try {
      const years = Array.isArray(year) ? year : [year];
      const parsed = years
        .map((v) => Number(v))
        .filter((v) => Number.isFinite(v) && v >= 1970);
      if (parsed.length === 0) {
        setCalendarHolidays([]);
        return;
      }
      const minYear = Math.min(...parsed);
      const maxYear = Math.max(...parsed);
      const from = `${String(minYear - 1)}-01-01`;
      const to = `${String(maxYear + 1)}-12-31`;
      const data = await apiFetchJson(`/api/holidays?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`, {
        method: 'GET'
      });
      setCalendarHolidays(Array.isArray(data?.holidays) ? data.holidays : []);
    } catch (e) {
      setCalendarHolidays([]);
      setCalendarHolidaysError(e?.message || 'Erreur chargement jours fériés.');
    } finally {
      setCalendarHolidaysBusy(false);
    }
  };

  const handleAddCalendarHoliday = async ({ dateYmd, label }) => {
    try {
      if (!isAdmin && !isAnyManager) return;
      const d = String(dateYmd || '').slice(0, 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) {
        alert('Date invalide.');
        return;
      }
      await runOp(`Ajout du jour férié ${d}…`, async () => {
        await apiFetchJson('/api/holidays', {
          method: 'POST',
          body: JSON.stringify({ dateYmd: d, label: String(label || '').trim() })
        });
        const y = Number(d.slice(0, 4));
        await loadCalendarHolidays(y);
      });
      toast.success(`Jour férié ${d} ajouté.`);
    } catch (e) {
      alert(e?.message || 'Erreur ajout jour férié.');
    }
  };

  const handleDeleteCalendarHoliday = async ({ id, dateYmd }) => {
    try {
      if (!isAdmin && !isAnyManager) return;
      const payload = {};
      if (id) payload.id = String(id);
      if (dateYmd) payload.dateYmd = String(dateYmd).slice(0, 10);
      if (!payload.id && !payload.dateYmd) return;
      await runOp(`Suppression du jour férié ${payload.dateYmd || ''}…`, async () => {
        await apiFetchJson('/api/holidays', {
          method: 'DELETE',
          body: JSON.stringify(payload)
        });
        const y = payload.dateYmd ? Number(String(payload.dateYmd).slice(0, 4)) : Number(currentMonth?.getFullYear?.() || new Date().getFullYear());
        await loadCalendarHolidays(y);
      });
      toast.success(`Jour férié ${payload.dateYmd || ''} supprimé.`);
    } catch (e) {
      alert(e?.message || 'Erreur suppression jour férié.');
    }
  };

  const handleSendPmMonthPlanning = async () => {
    try {
      if (!isAdmin && !isAnyManager) return;

      const techId = String(pmSendTechUserId || '').trim();
      if (!techId) {
        alert('Veuillez sélectionner un technicien.');
        return;
      }

      const tech = (Array.isArray(users) ? users : []).find((u) => u && String(u.id) === techId) || null;
      const technicianName = String(tech?.technicianName || '').trim();
      if (!technicianName) {
        alert("Le technicien sélectionné n'a pas de nom de technicien configuré.");
        return;
      }

      const month = String(pmMonth || '').trim();
      if (!/^\d{4}-\d{2}$/.test(month)) {
        alert('Mois PM invalide.');
        return;
      }

      const normalizeYmd = (v) => {
        const s = v ? String(v).slice(0, 10) : '';
        if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return '';
        return s;
      };

      const normalizePmType = (v) =>
        String(v || '')
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .trim()
          .toLowerCase()
          .replace(/\s+/g, '');

      const sitesByIdSite = new Map(
        (Array.isArray(sites) ? sites : [])
          .map(getUpdatedSite)
          .filter(Boolean)
          .map((s) => [String(s.idSite || '').trim(), s])
          .filter(([k]) => Boolean(k))
      );

      const items = Array.isArray(pmItems) ? pmItems : [];
      const assignments = [];
      for (const it of items) {

        const pmNumber = String(it?.number || '').trim();
        if (!pmNumber) continue;

        const siteCode = String(it?.siteCode || '').trim();
        if (!siteCode) continue;

        const site = sitesByIdSite.get(siteCode) || null;
        if (!site) continue;

        if (String(site?.technician || '').trim() !== technicianName) continue;

        const rawDate = normalizeYmd(it?.reprogrammationDate) || normalizeYmd(it?.scheduledWoDate);
        if (!rawDate) continue;

        const mt = normalizePmType(it?.maintenanceType);
        if (mt !== 'fullpmwo') continue;

        const shifted = ymdShiftForWorkdays(rawDate);
        const plannedDate = shifted || rawDate;
        if (String(plannedDate).slice(0, 7) !== month) continue;

        assignments.push({
          month,
          pmNumber,
          siteId: String(site.id),
          siteCode,
          plannedDate,
          maintenanceType: 'FullPMWO',
          technicianUserId: techId,
          technicianName
        });
      }

      if (assignments.length === 0) {
        alert('Aucune maintenance PM à envoyer pour ce technicien sur ce mois.');
        return;
      }

      const ok = window.confirm(
        `Confirmer l'envoi du planning PM mensuel ?\n\nMois: ${month}\nTechnicien: ${technicianName}\nTickets: ${assignments.length}`
      );
      if (!ok) return;

      setPmSendBusy(true);
      const op = startOperation(`Envoi du planning PM ${month}…`, `Technicien : ${technicianName} — ${assignments.length} ticket(s)`);
      try {
        const data = await apiFetchJson('/api/pm-assignments/send-month', {
          method: 'POST',
          body: JSON.stringify({ assignments })
        });

        op.dismiss();
        alert(
          `✅ Planning PM envoyé.\n\nCréées: ${Number(data?.created || 0)}\nMises à jour: ${Number(data?.updated || 0)}\nEn statut envoyée: ${Number(data?.sent || 0)}`
        );
      } finally {
        op.dismiss();
      }
    } catch (e) {
      alert(e?.message || "Erreur lors de l'envoi du planning PM.");
    } finally {
      setPmSendBusy(false);
      setPmNocProgress(0);
      setPmNocStep('');
    }
  };

  const exportBusyRef = useRef(false);
  const pmRetiredAutoApplyBusyRef = useRef(false);
  const pmRetiredAutoApplyKeyRef = useRef('');
  useEffect(() => {
    exportBusyRef.current = Boolean(exportBusy);
  }, [exportBusy]);

  const pmRetiredComputeBusyRef = useRef(false);
  const pmRetiredComputeKeyRef = useRef('');

  useEffect(() => {
    (async () => {
      try {
        const role = String(authUser?.role || '').trim();
        if (!(role === 'admin' || role === 'manager' || role === 'manager_bzv_pool')) return;

        const month = String(pmMonth || '').trim() || new Date().toISOString().slice(0, 7);
        if (!/^\d{4}-\d{2}$/.test(month)) return;

        const key = `${String(authUser?.role || '')}|${month}`;
        if (pmRetiredComputeKeyRef.current === key) return;
        if (pmRetiredComputeBusyRef.current) return;

        pmRetiredComputeBusyRef.current = true;

        const id = pmMonthId || (await ensurePmMonth(month));
        if (!id) return;

        if (!pmMonthId) setPmMonthId(id);
        if (pmMonth !== month) setPmMonth(month);

        await refreshPmRetiredSites(id, month);

        pmRetiredComputeKeyRef.current = key;
      } catch {
        // ignore
      } finally {
        pmRetiredComputeBusyRef.current = false;
      }
    })();
  }, [authUser?.id, authUser?.role, pmMonth, pmMonthId]);

  useEffect(() => {
    (async () => {
      try {
        if (!(authUser?.role === 'admin' || authUser?.role === 'manager')) return;

        const payload = pmRetiredSites && typeof pmRetiredSites === 'object' ? pmRetiredSites : null;
        if (!payload) return;

        const month = String(payload?.month || '').trim();
        const scopeZones = Array.isArray(payload?.scopeZones) ? payload.scopeZones : [];
        const retiredItems = Array.isArray(payload?.items) ? payload.items : [];
        const activeItems = Array.isArray(payload?.activeItems) ? payload.activeItems : [];

        if (!month) return;

        const key = `${month}|${scopeZones.join(',')}|${retiredItems.length}|${activeItems.length}`;
        if (pmRetiredAutoApplyKeyRef.current === key) return;
        if (pmRetiredAutoApplyBusyRef.current) return;

        const retiredSites = retiredItems.map((it) => ({
          zone: it?.zone,
          siteCode: it?.siteCode
        }));

        const activeSites = activeItems.map((it) => ({
          zone: it?.zone,
          siteCode: it?.siteCode
        }));

        if (retiredSites.length === 0 && activeSites.length === 0) {
          pmRetiredAutoApplyKeyRef.current = key;
          return;
        }

        pmRetiredAutoApplyBusyRef.current = true;

        await apiFetchJson('/api/sites/apply-retired-from-pm', {
          method: 'POST',
          body: JSON.stringify({
            scopeZones,
            retiredSites,
            activeSites
          })
        });

        await loadData();

        pmRetiredAutoApplyKeyRef.current = key;
      } catch {
        // ignore
      } finally {
        pmRetiredAutoApplyBusyRef.current = false;
      }
    })();
  }, [pmRetiredSites, authUser?.role]);

  const renderPwaUpdateBanner = () => {
    if (!pwaUpdate?.available) return null;
    return (
      <div className="fixed inset-0 z-[9999] bg-black/60 flex items-center justify-center p-4">
        <div className="max-w-3xl mx-auto bg-white border border-indigo-200 shadow-lg rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="min-w-0">
            <div className="font-bold text-gray-900">Mise à jour obligatoire</div>
            <div className="text-sm text-red-700 font-semibold mt-1">Veuillez mettre à jour l’application pour continuer.</div>
            <div className="text-sm text-gray-600">
              Version actuelle : <span className="font-semibold">{String(pwaUpdate?.currentVersion || APP_VERSION)}</span>
              {' • '}
              Nouvelle version : <span className="font-semibold">{String(pwaUpdate?.serverVersion || '')}</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => {
                const reg = pwaUpdate?.registration;
                const waiting = reg?.waiting;

                const hardReloadForUpdate = async () => {
                  try {
                    if ('serviceWorker' in navigator) {
                      const regs = await navigator.serviceWorker.getRegistrations();
                      await Promise.all((regs || []).map((r) => r.update?.().catch(() => false)));
                      await Promise.all((regs || []).map((r) => r.unregister().catch(() => false)));
                    }
                  } catch {
                    // ignore
                  }
                  try {
                    if ('caches' in window) {
                      const keys = await caches.keys();
                      await Promise.all((keys || []).map((k) => caches.delete(k).catch(() => false)));
                    }
                  } catch {
                    // ignore
                  }
                  try {
                    const base = `${window.location.origin}/index.html`;
                    const next = `${base}?update=${Date.now()}`;
                    window.location.replace(next);
                  } catch {
                    window.location.reload();
                  }
                };

                setPwaUpdate((prev) => ({ ...(prev || {}), available: false, badge: false }));
                if (!waiting) {
                  try {
                    localStorage.setItem(APP_VERSION_STORAGE_KEY, APP_VERSION);
                  } catch (e) {
                  }
                  try {
                    localStorage.removeItem(APP_VERSION_DISMISSED_KEY);
                    localStorage.removeItem(APP_VERSION_SNOOZED_AT_KEY);
                  } catch (e) {
                  }
                  hardReloadForUpdate();
                  return;
                }
                try {
                  try {
                    localStorage.setItem(APP_VERSION_STORAGE_KEY, APP_VERSION);
                  } catch (e) {
                  }
                  try {
                    waiting.postMessage({ type: 'CLEAR_CACHES' });
                  } catch {
                  }
                  waiting.postMessage({ type: 'SKIP_WAITING' });
                } catch {
                  hardReloadForUpdate();
                  return;
                }
                setPwaUpdate((prev) => ({ ...(prev || {}), requested: true, forced: false }));
              }}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 font-semibold w-full sm:w-auto"
            >
              Mettre à jour
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderPwaUpdateBadge = () => {
    if (!pwaUpdate?.badge) return null;
    return (
      <button
        type="button"
        onClick={() => setPwaUpdate((prev) => ({ ...(prev || {}), available: true, badge: false, forced: true}))}
        className="fixed top-4 right-4 z-[9999] bg-indigo-600 text-white px-4 py-3 rounded-full shadow-xl text-sm font-bold hover:bg-indigo-700 ring-2 ring-white"
        title="Nouvelle version disponible"
      >
        MAJ
      </button>
    );
  };

  useEffect(() => {
    let canceled = false;

    let intervalId = null;
    let onFocus = null;
    let onVisibility = null;

    const cmp = (a, b) => {
      const pa = String(a || '0.0.0').split('.').map((x) => Number(x) || 0);
      const pb = String(b || '0.0.0').split('.').map((x) => Number(x) || 0);
      for (let i = 0; i < Math.max(pa.length, pb.length); i += 1) {
        const da = pa[i] || 0;
        const db = pb[i] || 0;
        if (da !== db) return da > db ? 1 : -1;
      }
      return 0;
    };

    const majorOf = (v) => {
      const n = Number(String(v || '0').split('.')[0] || 0);
      return Number.isFinite(n) ? n : 0;
    };

    const checkServerVersion = async () => {
      try {
        const resp = await fetch('/app-version.json', { cache: 'no-store' });
        const raw = await resp.text();
        const data = raw ? JSON.parse(raw) : null;

        const serverVersion = String(data?.version || '').trim();
        if (!serverVersion) return;
        try {
          localStorage.setItem(APP_VERSION_REQUIRED_KEY, serverVersion);
        } catch {
          // ignore
        }
        const currentVersion = APP_VERSION;
        const hasNew = cmp(serverVersion, currentVersion) > 0;
        if (!hasNew) return;

        let dismissedFor = '';
        let snoozedAt = 0;
        try {
          dismissedFor = String(localStorage.getItem(APP_VERSION_DISMISSED_KEY) || '').trim();
          snoozedAt = Number(localStorage.getItem(APP_VERSION_SNOOZED_AT_KEY) || 0);
        } catch (e) {
        }

        const msSinceSnooze = snoozedAt > 0 ? Date.now() - snoozedAt : 0;
        const forceAfterMs = APP_VERSION_FORCE_AFTER_DAYS * 24 * 60 * 60 * 1000;
        const forceBySnooze = snoozedAt > 0 && msSinceSnooze >= forceAfterMs;

        const dismissedThisVersion = dismissedFor && dismissedFor === serverVersion;
        const forceByMajor = majorOf(serverVersion) > majorOf(currentVersion);
        const force = Boolean(APP_VERSION_FORCE_FOR_ANY_UPDATE || forceByMajor || forceBySnooze);

        if (canceled) return;

        setPwaUpdate((prev) => ({
          ...(prev || {}),
          currentVersion,
          serverVersion,
          available: Boolean(force && !dismissedThisVersion),
          badge: true,
          forced: Boolean(force)
        }));
      } catch {
        // ignore
      }
    };

    checkServerVersion();

    onFocus = () => checkServerVersion();
    onVisibility = () => {
      if (document.visibilityState === 'visible') checkServerVersion();
    };
    const onOnline = () => checkServerVersion();
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('online', onOnline);
    intervalId = window.setInterval(() => checkServerVersion(), 60 * 1000);

    return () => {
      canceled = true;
      try {
        if (intervalId) window.clearInterval(intervalId);
        if (onFocus) window.removeEventListener('focus', onFocus);
        if (onVisibility) document.removeEventListener('visibilitychange', onVisibility);
        window.removeEventListener('online', onOnline);
      } catch {
        // ignore
      }
    };
  }, []);

  useEffect(() => {
    if (!pwaUpdate?.requested) return;
    if (!('serviceWorker' in navigator)) return;
    const onControllerChange = () => {
      window.location.reload();
    };
    navigator.serviceWorker.addEventListener('controllerchange', onControllerChange);
    return () => {
      navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange);
    };
  }, [pwaUpdate?.requested]);

  const runExport = async ({ label, fn }) => {
    if (exportBusyRef.current) return false;
    const op = startOperation(String(label || 'Export…'), 'Génération du fichier…');
    setExportBusy(true);
    setExportProgress(10);
    setExportStep(String(label || 'Export…'));
    await new Promise((r) => setTimeout(r, 20));
    try {
      setExportProgress(35);
      await fn();
      setExportProgress(100);
      op.done('Fichier généré.');
      return true;
    } catch (e) {
      op.dismiss();
      alert(e?.message || "Erreur lors de l'export.");
      return false;
    } finally {
      setTimeout(() => {
        setExportBusy(false);
        setExportProgress(0);
        setExportStep('');
      }, 600);
    }
  };

  const ymdInTimeZone = (d, timeZone) => {
    try {
      return new Intl.DateTimeFormat('en-CA', {
        timeZone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).format(d);
    } catch {
      return new Date().toISOString().slice(0, 10);
    }
  };

  const runDailyNhUpdate = async () => {
    const todayYmd = ymdInTimeZone(new Date(), 'Africa/Brazzaville');
    const stored = await storage.get(DAILY_NH_UPDATE_STORAGE_KEY);
    const already = stored?.value ? String(stored.value).slice(0, 10) === todayYmd : false;
    if (already) return { ok: true, skipped: true, today: todayYmd };

    const op = startOperation('Mise à jour quotidienne NH…', 'Recalcul des projections + contrôle de cohérence des compteurs.');
    try {
      const res = await apiFetchJson('/api/sites/daily-update', {
        method: 'POST',
        body: JSON.stringify({})
      });
      await storage.set(DAILY_NH_UPDATE_STORAGE_KEY, todayYmd);
      const flagged = Number(res?.quarantinedCount || 0);
      const failed = Number(res?.quarantineFailedCount || 0);
      const zoneDetail = res?.updatedByZone && typeof res.updatedByZone === 'object'
        ? ' (' + Object.entries(res.updatedByZone).map(([z, n]) => `${z}: ${n}`).join(' • ') + ')'
        : '';
      op.done(
        flagged > 0
          ? `${Number(res?.updatedCount || 0)} site(s) recalculés${zoneDetail} — ⚠️ ${flagged} relevé(s) incohérent(s) → quarantaine.`
          : `${Number(res?.updatedCount || 0)} site(s) recalculés${zoneDetail}.`
      );
      if (failed > 0) {
        toast.error(`Quarantaine : ${failed} incohérence(s) NON persistée(s) — vérifier la base.`);
      }
      return res;
    } catch (e) {
      op.dismiss();
      throw e;
    }
  };

  const loadNhQuarantineCount = async () => {
    try {
      const res = await apiFetchJson('/api/nh-quarantine?status=pending', { method: 'GET' });
      setNhPendingCount(Number(res?.pendingCount || 0));
    } catch {
      setNhPendingCount(0);
    }
  };

  useEffect(() => {
    if (!authUser?.id) return;

    let active = true;
    let busy = false;
    let onFocus = null;
    let onVisibility = null;

    const tick = async () => {
      if (!active) return;
      if (busy) return;
      busy = true;
      try {
        const res = await runDailyNhUpdate();
        if (res && res.ok && !res.skipped) {
          await loadData();
        }
        await loadNhQuarantineCount();
      } catch {
        // ignore
      } finally {
        busy = false;
      }
    };

    tick();
    
    onFocus = () => tick();
    onVisibility = () => {
      if (document.visibilityState === 'visible') tick();
    };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      active = false;
      try {
        if (onFocus) window.removeEventListener('focus', onFocus);
        if (onVisibility) document.removeEventListener('visibilitychange', onVisibility);
      } catch {
        // ignore
      }
    };
  }, [authUser?.id]);

  const refreshUsers = async () => {
    setUsersBusy(true);
    setUsersError('');
    try {
      const role = String(authUser?.role || '').trim();

      if (role === 'admin' || role === 'manager') {
        const data = await apiFetchJson('/api/users', { method: 'GET' });
        setUsers(Array.isArray(data?.users) ? data.users : []);
        return data;
      }

      if (role === 'manager_bzv_pool' || role === 'controller' || role === 'field_supervisor' || role === 'viewer' || role === 'warehouse') {
        const data = await apiFetchJson('/api/technicians', { method: 'GET' });
        const techs = Array.isArray(data?.technicians) ? data.technicians : [];
        const mapped = techs.map((t) => ({ ...t, role: 'technician' }));
        setUsers(mapped);
        return { users: mapped };
      }


      setUsers([]);
      return { users: [] };
    } catch (e) {
      setUsersError(e?.message || 'Erreur lors du chargement des techniciens.');
      throw e;
    } finally {
      setUsersBusy(false);
    }
  };

  useEffect(() => {
    (async () => {
      const startedAt = Date.now();
      try {
        const data = await apiFetchJson('/api/auth/me', { method: 'GET' });
        if (data?.user?.email) {
          setAuthUser(data.user);
          lastActivityRef.current = Date.now();
          try { localStorage.setItem(INACTIVITY_STORAGE_KEY, String(Date.now())); } catch {}
          try {
            await runDailyNhUpdate();
          } catch (e) {
            // ignore
          }
          await loadData();
          await loadFicheHistory();
          if (data?.user?.role === 'admin' || data?.user?.role === 'manager' || data?.user?.role === 'manager_bzv_pool') {
            await loadTicketNumber();
          }
          if (
            data?.user?.role === 'admin' ||
            data?.user?.role === 'manager' ||
            data?.user?.role === 'manager_bzv_pool' ||
            data?.user?.role === 'controller' ||
            data?.user?.role === 'field_supervisor' ||
            data?.user?.role === 'viewer' ||
            data?.user?.role === 'warehouse'
          ) {
            try {
              await refreshUsers();
            } catch {
              // ignore
            }
          }
          if (data?.user?.role === 'technician') {
            setInterventionsStatus('all');
            setInterventionsTechnicianUserId('all');
            setTechnicianInterventionsTab('tomorrow');
            setShowTechnicianInterventionsFilters(false);
            await loadInterventions(interventionsMonth, 'all', 'all');
            await loadPmAssignments(interventionsMonth);
          }
        }
      } catch (e) {
        // ignore
      } finally {
        const remaining = SPLASH_MIN_MS - (Date.now() - startedAt);
        setTimeout(() => setAuthChecking(false), Math.max(0, remaining));
      }
    })();
  }, []);

  useEffect(() => {
    if (!showUsersModal) return;
    if (authUser?.role !== 'admin') return;

    (async () => {
      try {
        await refreshUsers();
      } catch (e) {
      }
    })();
  }, [showUsersModal, authUser?.role]);

  const loadData = async () => {
    try {
      const data = await apiFetchJson('/api/sites', { method: 'GET' });
      const rows = Array.isArray(data?.sites) ? data.sites : [];
      const normYmd = (d) => {
        const s = String(d || '').slice(0, 10);
        return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : '';
      };

      const enriched = rows.map((site) => {
        const retiredRaw = site?.retired;
        const retired =
          retiredRaw === true ||
          retiredRaw === 1 ||
          retiredRaw === '1' ||
          String(retiredRaw || '').trim().toLowerCase() === 'true';
        const nhEstimated = calculateEstimatedNH(site.nh2A, site.dateA, site.regime);
        const diffEstimated = calculateDiffNHs(site.nh1DV, nhEstimated);
        const epvDates = calculateEPVDates(site.regime, site.dateA, site.nh1DV, nhEstimated, site?.seuil);
        const epv1 = normYmd(epvDates.epv1) || normYmd(site.epv1);
        const epv2 = normYmd(epvDates.epv2) || normYmd(site.epv2);
        const epv3 = normYmd(epvDates.epv3) || normYmd(site.epv3);
        return {
          ...site,
          retired,
          nhEstimated,
          diffEstimated,
          epv1,
          epv2,
          epv3,
          daysUntilEPV1: getDaysUntil(epvDates.epv1)
        };
      });
      setSites(enriched);
    } catch (error) {
      // Erreur transitoire (réseau/poll de fond) : on conserve l'état
      // courant plutôt que de vider le dashboard — re-tenté au prochain cycle.
    }
  };

  const yyyyMmFromDate = (d) => {
    const dt = d instanceof Date ? d : new Date(d);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`;
  };

  const monthRange = (yyyyMm) => {
    const base = String(yyyyMm || '').trim();
    if (!/^\d{4}-\d{2}$/.test(base)) {
      const today = new Date().toISOString().slice(0, 7);
      return monthRange(today);
    }
    const from = `${base}-01`;
    const d = new Date(from);
    const last = new Date(d.getFullYear(), d.getMonth() + 1, 0);
    const to = `${last.getFullYear()}-${String(last.getMonth() + 1).padStart(2, '0')}-${String(last.getDate()).padStart(2, '0')}`;
    return { from, to };
  };

  const loadPmAssignments = async (yyyyMm = interventionsMonth) => {
    setPmAssignmentsError('');
    setPmAssignmentsBusy(true);
    try {
      const { from, to } = monthRange(yyyyMm);
      const qs = new URLSearchParams({ from, to });
      const data = await apiFetchJson(`/api/pm-assignments?${qs.toString()}`, { method: 'GET' });
      setPmAssignments(Array.isArray(data?.assignments) ? data.assignments : []);
    } catch (e) {
      setPmAssignments([]);
      setPmAssignmentsError(e?.message || 'Erreur serveur.');
    } finally {
      setPmAssignmentsBusy(false);
    }
  };

  const normalizePmType = (v) =>
    String(v || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '');

  const techCalendarPmTypeLabel = (item) => {
    const mt = normalizePmType(item?.maintenanceType);
    if (mt === 'fullpmwo') return 'PM';
    const epv = String(item?.epvType || '').trim().toUpperCase();
    if (epv === 'EPV1') return 'V1';
    if (epv === 'EPV2') return 'V2';
    if (epv === 'EPV3') return 'V3';
    return 'V';
  };

  const getTechCalendarEventsForDay = (ymd) => {
    const dateStr = String(ymd || '').slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return [];
    const monthKey = String(dateStr).slice(0, 7);
  
    const siteById = new Map((Array.isArray(sites) ? sites : []).map((s) => [String(s?.id || ''), s]));
  
    const interventionsMap = new Map(
      (Array.isArray(interventions) ? interventions : [])
        .filter(Boolean)
        .map((i) => [
          `${String(i?.siteId || '')}|${String(i?.plannedDate || '').slice(0, 10)}|${String(i?.epvType || '')}`,
          i
        ])
    );

    // Fallback site+epvType : si la date EPV recalculée a dérivé depuis la création
    // de l'intervention, on rattache quand même le record ouvert le plus proche —
    // sinon le calendrier affiche 'planned' alors que l'intervention est 'sent'.
    const interventionsBySiteEpv = new Map();
    (Array.isArray(interventions) ? interventions : [])
      .filter(Boolean)
      .filter((i) => {
        const st = String(i?.status || '').trim().toLowerCase();
        return st !== 'done' && st !== 'non_fait';
      })
      .forEach((i) => {
        const k = `${String(i?.siteId || '')}|${String(i?.epvType || '')}`;
        const prev = interventionsBySiteEpv.get(k);
        if (!prev || String(i?.updatedAt || i?.createdAt || '') > String(prev?.updatedAt || prev?.createdAt || '')) {
          interventionsBySiteEpv.set(k, i);
        }
      });
    
    const pmItems = (Array.isArray(pmAssignments) ? pmAssignments : [])
    .filter(Boolean)
    .filter((p) => String(p?.plannedDate || '').slice(0, 10) === dateStr)
    .filter((p) => normalizePmType(p?.maintenanceType) === 'fullpmwo');

    const buildVidangesFromSitesForDay = () => {
      const out = [];
      const list = Array.isArray(sites) ? sites : [];
      const norm = (d) => {
        const s = String(d || '').slice(0, 10);
        return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : '';
      };
      
      list
        .filter(Boolean)
        .forEach((site) => {
          const updated = typeof getUpdatedSite === 'function' ? getUpdatedSite(site) : site;
          if (updated?.retired) return;
  
          const pushOne = (epvType, rawDate) => {
            const src = norm(rawDate);
            if (!src) return;
            const shifted = typeof ymdShiftForWorkdays === 'function' ? ymdShiftForWorkdays(src) : '';
            const plannedDate = String(shifted || src).slice(0, 10);
            if (String(plannedDate).slice(0, 7) !== monthKey) return;
            if (plannedDate !== dateStr) return;
  
            const k1 = `${String(site.id)}|${plannedDate}|${String(epvType || '')}`;
            const k2 = `${String(site.id)}|${src}|${String(epvType || '')}`;
            const intervention =
              interventionsMap.get(k1) ||
              interventionsMap.get(k2) ||
              interventionsBySiteEpv.get(`${String(site.id)}|${String(epvType || '')}`) ||
              null;
  
            out.push({
              id: intervention?.id || `${site.id}:${epvType}:${plannedDate}`,
              siteId: String(site.id),
              plannedDate,
              maintenanceType: 'VIDANGE',
              epvType,
              status: String(intervention?.status || 'planned'),
              technicianName: String(site?.technician || '')
            });
          };
  
          pushOne('EPV1', updated?.epv1);
          pushOne('EPV2', updated?.epv2);
          pushOne('EPV3', updated?.epv3);
        });
  
      return out;
    };
  
    const vidangeItems = buildVidangesFromSitesForDay();
 
    const pmSiteIds = new Set(pmItems.map((p) => String(p?.siteId || '').trim()).filter(Boolean));
    const vidSiteIds = new Set(vidangeItems.map((v) => String(v?.siteId || '').trim()).filter(Boolean));
  
    const decorate = (it) => {
      const sid = String(it?.siteId || '').trim();
      const hasPm = pmSiteIds.has(sid);
      const hasVid = vidSiteIds.has(sid);
      const matchInfo =
        hasPm && hasVid
          ? { kind: 'PM_VIDANGE', label: 'PM et Vidange' }
          : hasPm
            ? { kind: 'PM_SIMPLE', label: 'PM Simple' }
            : hasVid
              ? { kind: 'VIDANGE', label: 'Vidange' }
              : null;
  
      return {
        item: it,
        site: siteById.get(sid) || null,
        matchInfo
      };
    };
  
    return [...pmItems, ...vidangeItems]
      .map(decorate)
      .sort((a, b) => {
        const sa = String(a?.site?.nameSite || a?.item?.siteId || '');
        const sb = String(b?.site?.nameSite || b?.item?.siteId || '');
        return sa.localeCompare(sb);
      });
  };


  const loadInterventions = async (
    yyyyMm = interventionsMonth,
    status = interventionsStatus,
    technicianUserId = interventionsTechnicianUserId
  ) => {
    setInterventionsError('');
    setInterventionsBusy(true);
    try {
      const { from, to } = monthRange(yyyyMm);
      const qs = new URLSearchParams({ from, to });
      const effectiveStatus = isTechnician ? 'all' : status;
      if (effectiveStatus && effectiveStatus !== 'all') qs.set('status', effectiveStatus);
      if ((isAdmin || isManager) && technicianUserId && technicianUserId !== 'all') {
        qs.set('technicianUserId', String(technicianUserId));
      }
      // Technicien : charger aussi TOUTES les interventions encore ouvertes hors mois
      // — sinon le backlog (retards inter-mois) disparaît des onglets.
      if (isTechnician) qs.set('includeOpen', '1');
      const data = await apiFetchJson(`/api/interventions?${qs.toString()}`, { method: 'GET' });
      setInterventions(Array.isArray(data?.interventions) ? data.interventions : []);
    } catch (e) {
      setInterventions([]);
      setInterventionsError(e?.message || 'Erreur serveur.');
    } finally {
      setInterventionsBusy(false);
    }
  };

  const bumpInterventionsUiRev = () => {
    setInterventionsUiRev((v) => Number(v || 0) + 1);
  };

  const getInterventionKey = (siteId, plannedDate, epvType) => {
    return `${String(siteId || '')}|${String(plannedDate || '')}|${String(epvType || '')}`;
  };

  const handleCompleteIntervention = async (interventionId, payload = {}) => {
    let op = null;
    try {
      const it = (Array.isArray(interventions) ? interventions : []).find((x) => String(x?.id) === String(interventionId)) || null;
      // Événement EPV synthétisé (pas de record persisté) : le site vient du payload.
      const site = (Array.isArray(sites) ? sites : []).find(
        (s) => String(s?.id) === String(it?.siteId || payload?.siteId || '')
      ) || null;
      if (site?.retired) {
        alert('Site retiré : vidange bloquée.');
        return;
      }
      if (isClosedInterventionStatus(it?.status) && String(it?.status || '').trim().toLowerCase() === 'non_fait') {
        alert(`Intervention déjà clôturée en Non-fait.${it?.closeReason ? `\n\nMotif: ${String(it.closeReason)}` : ''}`);
        return;
      }
      const msgLines = [
        `Confirmer "Marquer effectuée" ?`,
        '',
        `Site: ${site?.nameSite || it?.siteId || payload?.siteId || ''}${site?.idSite ? ` (ID: ${site.idSite})` : ''}`,
        `Date planifiée: ${formatDate(it?.plannedDate || payload?.plannedDate)}`,
        `Type: ${String(it?.epvType || payload?.epvType || '')}`
      ];
      if (payload && (payload.doneDate || payload.nhNow)) {
        msgLines.push('');
      }
      if (payload?.doneDate) msgLines.push(`Date de vidange: ${String(payload.doneDate)}`);
      if (payload?.nhNow) msgLines.push(`Compteur actuel (NH): ${String(payload.nhNow)}`);
      
      try {
        const nhNowNum = Number(payload?.nhNow);
        const nh1dvNum = Number(site?.nh1DV);
        if (Number.isFinite(nhNowNum) && Number.isFinite(nh1dvNum)) {
          const diff = nhNowNum - nh1dvNum;
          if (Number.isFinite(diff)) {
            msgLines.push(`Vidange effectuée à : ${diff}H`);
          }
        }
      } catch {
        // ignore
      }
      const ok = window.confirm(msgLines.join('\n'));
      if (!ok) return;

      op = startOperation(
        'Validation de la vidange…',
        `${site?.nameSite || it?.siteId || payload?.siteId || ''} — ${String(it?.epvType || payload?.epvType || '')}`
      );

      const postComplete = async (extra = {}) => {
        const bodyPayload = {
          ...(payload || {}),
          // Contexte pour la résolution find-or-create côté serveur (événement
          // EPV synthétisé sans record) — ignoré quand l'id résout directement.
          siteId: it?.siteId || payload?.siteId || site?.id || '',
          epvType: it?.epvType || payload?.epvType || '',
          plannedDate: it?.plannedDate || payload?.plannedDate || '',
          technicianName: it?.technicianName || payload?.technicianName || site?.technician || '',
          ...extra
        };
        const urlId = it?.id || 'auto';
        return apiFetchJson(`/api/interventions/${encodeURIComponent(String(urlId))}/complete`, {
          method: 'POST',
          body: JSON.stringify(bodyPayload)
        });
      };

      try {
        await postComplete();
      } catch (err) {
        // Compteur < NH1 DV : le serveur demande une confirmation de rebase
        // (deepsea/générateur changé) au lieu de bloquer sec.
        if (err?.data?.code === 'nh_below_dv') {
          const okRebase = window.confirm(
            `${err?.data?.error || err.message}\n\nConfirmer le changement de compteur/générateur ?\n` +
              `La vidange rebasera NH1 DV = ${Number(payload?.nhNow)}H (ancien NH1 DV : ${Number(err?.data?.nh1Dv)}H).`
          );
          if (!okRebase) return;
          await postComplete({ allowRebase: true });
        } else if (err?.data?.code === 'retro_vidange') {
          const okRetro = window.confirm(
            `${err?.data?.error || err.message}\n\n` +
              `Le site possède un relevé réel plus récent (${Number(err?.data?.lastNh2A)}H le ${String(err?.data?.lastDateA || '')}).\n` +
              `NH1 DV sera rebasé à ${Number(payload?.nhNow)}H au ${String(payload?.doneDate || '')}, ` +
              `et le dernier relevé réel sera conservé comme état actuel (le compteur ne peut pas reculer).\n\n` +
              `Confirmer la vidange rétroactive ?`
          );
          if (!okRetro) return;
          await postComplete({ allowRetro: true });
        } else if (err?.data?.code === 'counter_regress') {
          const okRegress = window.confirm(
            `${err?.data?.error || err.message}\n\n` +
              `Le compteur saisi est inférieur au dernier relevé connu — possible erreur de saisie, ` +
              `ou relevé précédent erroné. La valeur saisie remplacera l'état actuel.\n\n` +
              `Confirmer ce compteur ?`
          );
          if (!okRegress) return;
          await postComplete({ allowCounterRegress: true });
        } else if (err?.data?.code === 'counter_conflict') {
          // Conflit de données non résolvable automatiquement — bloquant.
          alert(
            `${err?.data?.error || err.message}\n\n` +
              `Cette vidange ne peut pas être appliquée en l'état : les données se contredisent.`
          );
          return;
        } else {
          throw err;
        }
      }
      op.update({ detail: 'Rechargement des données…' });
      await loadData();
      await loadInterventions();
      await loadFicheHistory();
      bumpInterventionsUiRev();
      const techName =
        String(authUser?.technicianName || authUser?.technician_name || it?.technicianName || it?.technician_name || authUser?.email || '').trim();

      op.dismiss();
      alert(`VIDANGE DU SITE ${String(site?.nameSite || it?.siteId || '').trim()} EFFECTUEE par ${techName || 'Technicien'}`);
    } catch (e) {
      try { op?.dismiss?.(); } catch { /* ignore */ }
      alert(e?.message || 'Erreur serveur.');
    }
  };

  const loadTicketNumber = async () => {
    try {
      const z = String(authUser?.zone || '').trim();
      const qs = z ? `?zone=${encodeURIComponent(z)}` : '';
      const data = await apiFetchJson(`/api/meta/ticket-number${qs}`, { method: 'GET' });
      if (Number.isFinite(Number(data?.next))) {
        setTicketNumber(Number(data.next));
      }
    } catch (error) {
      console.log('Numéro de ticket par défaut: T01201');
    }
  };

  const handleSetNextTicketNumber = async () => {
    try {
      if (!isAdmin && !isManager) return;
      const raw = window.prompt('Définir le prochain ticket (ex: 1250 pour T01250)', String(ticketNumber || 1250));
      if (raw == null) return;
      const next = Number(String(raw).replace(/[^0-9]+/g, ''));
      if (!Number.isFinite(next) || Math.floor(next) !== next || next < 1) {
        alert('Valeur invalide.');
        return;
      }

      const ok = window.confirm(`Confirmer: prochain numéro = ${String(next).padStart(5, '0')} ?`);
      if (!ok) return;

      const res = await runOp('Mise à jour du prochain numéro de ticket…', async () => {
        const r = await apiFetchJson('/api/meta/ticket-number/set', {
          method: 'POST',
          body: JSON.stringify({ next, zone: String(authUser?.zone || '').trim() })
        });
        await loadTicketNumber();
        return r;
      });
      alert(`✅ Prochain ticket défini sur ${String(res?.nextTicket || `T${String(next).padStart(5, '0')}`)}`);
    } catch (e) {
      alert(e?.message || 'Erreur serveur.');
    }
  };

  const loadFicheHistory = async () => {
    setFicheHistoryBusy(true);
    try {
      const data = await apiFetchJson('/api/fiche-history', { method: 'GET' });
      setFicheHistory(Array.isArray(data?.fiches) ? data.fiches : []);
      // Flux KPI sans limite (zone-borné) — imports VIDANGES DONE compris.
      try {
        const kpiData = await apiFetchJson('/api/fiche-history?slim=1', { method: 'GET' });
        setKpiFiches(Array.isArray(kpiData?.fiches) ? kpiData.fiches : []);
      } catch { /* fallback sur ficheHistory */ }
    } catch (error) {
      // Erreur transitoire : conserver la liste courante (stale > vide).
    } finally {
      setFicheHistoryBusy(false);
    }
  };

  const saveFicheHistory = async (history) => {
    try {
      await storage.set('fiche-history', JSON.stringify(history));
    } catch (error) {
      console.error('Erreur sauvegarde historique:', error);
    }
  };

  const saveTicketNumber = async (num) => {
    try {
      // ticket number is server-side (D1). no-op.
    } catch (error) {
      console.error('Erreur sauvegarde numéro:', error);
    }
  };

  const PRESENCE_TTL_MS = 20000;

  const getCurrentActivityLabel = () => {
    if (showUsersModal) return 'Gestion des utilisateurs';
    if (showAccountModal) return 'Mon compte';
    if (showPresenceModal) return 'Consultation présence';
    if (showCalendar) return 'Calendrier';
    if (showHistory) return 'Historique';
    if (showPm) return 'Maintenances (PM)';
    if (showFicheModal) return 'Fiche d\'intervention';
    if (showBannerUpload) return 'Upload bannière';
    if (showDayDetailsModal) return 'Détails du jour';
    if (showAddForm) return 'Création site';
    if (showEditForm) return 'Édition site';
    if (showUpdateForm) return 'Mise à jour site';
    if (dashboardDetails.open) return 'Détails dashboard';
    if (showResetConfirm) return 'Confirmation réinitialisation';
    if (showInterventions) return 'Interventions';
    return 'Dashboard / liste sites';
  };

  const pmNormKey = (k) =>
    String(k || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
      .toLowerCase()
      .replace(/\s*\/\s*/g, '/')
      .replace(/\s*\-\s*/g, '-')
      .replace(/_+/g, ' ')
      .replace(/\s+/g, ' ');

  const pmGet = (row, ...candidates) => {
    if (!row || typeof row !== 'object') return undefined;
    const map = new Map(Object.keys(row).map((k) => [pmNormKey(k), row[k]]));
    for (const c of candidates) {
      const v = map.get(pmNormKey(c));
      if (v != null && String(v).trim() !== '') return v;
    }
    return undefined;
  };

  const pmNormalizeDate = (value) => {
    if (!value && value !== 0) return '';
    if (typeof value === 'number') {
      try {
        const d = XLSX.SSF.parse_date_code(value);
        if (!d || !d.y || !d.m || !d.d) return '';
        return `${d.y}-${String(d.m).padStart(2, '0')}-${String(d.d).padStart(2, '0')}`;
      } catch {
        return '';
      }
    }

    const raw = String(value).trim();
    if (!raw) return '';
    if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);

    const m1 = raw.match(/^(\d{2})[\/\.\-](\d{2})[\/\.\-](\d{4})/);
    if (m1) {
      const dd = m1[1];
      const mm = m1[2];
      const yyyy = m1[3];
      return `${yyyy}-${mm}-${dd}`;
    }

    return raw.slice(0, 10);
  };

  const pmInferType = (row) => {
    const s = String(row?.['Short description'] || row?.['Short Description'] || row?.short_description || row?.description || '').toLowerCase();
    if (s.includes('epv1')) return 'EPV1';
    if (s.includes('dg') || s.includes('generator')) return 'DG Service';
    if (s.includes('air') || s.includes('conditioning') || s.includes('clim')) return 'Air Conditioning Service';
    if (s.includes('fullpm') || s.includes('full pm') || s.includes('full pmwo') || s.includes('pmwo')) return 'FullPMWO';
    return '';
  };

  const loadPmMonths = async () => {
    const data = await apiFetchJson('/api/pm/months', { method: 'GET' });
    setPmMonths(Array.isArray(data?.months) ? data.months : []);
    return Array.isArray(data?.months) ? data.months : [];
  };

  const ensurePmMonth = async (yyyymm) => {
    const month = String(yyyymm || '').trim();
    if (!month) return '';

    if (isAdmin) {
      const data = await apiFetchJson('/api/pm/months', {
        method: 'POST',
        body: JSON.stringify({ month })
      });
      return data?.month?.id ? String(data.month.id) : '';
    }

    const months = await loadPmMonths();
    const found = (Array.isArray(months) ? months : []).find((m) => String(m?.month || '').trim() === month) || null;
    return found?.id ? String(found.id) : '';
  };

  const loadPmItems = async (monthId, opts = {}) => {
    const mId = String(monthId || '').trim();
    if (!mId) return;

    const q = opts?.q != null ? String(opts.q || '').trim() : String(pmSearch || '').trim();
    const state = opts?.state != null ? String(opts.state || '').trim() : String(pmFilterState || '').trim();
    const from = opts?.from != null ? String(opts.from || '').trim() : String(pmFilterFrom || '').trim();
    const to = opts?.to != null ? String(opts.to || '').trim() : String(pmFilterTo || '').trim();
    const reprog = opts?.reprog != null ? String(opts.reprog || '').trim() : String(pmFilterReprog || '').trim();

    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (state && state !== 'all') params.set('state', state);
    if (from) params.set('from', String(from).slice(0, 10));
    if (to) params.set('to', String(to).slice(0, 10));

    if (reprog && reprog !== 'all') {
      if (reprog === 'any') params.set('reprog', 'only');
      else params.set('reprogStatus', String(reprog).toUpperCase());
    }

    const qs = params.toString();
    const url = `/api/pm/months/${mId}/items${qs ? `?${qs}` : ''}`;

    const data = await apiFetchJson(url, { method: 'GET' });
    setPmItems(Array.isArray(data?.items) ? data.items : []);
  };

useEffect(() => {
    if (!showPm) return;
    if (!pmMonthId) return;

    const t = setTimeout(() => {
      loadPmItems(pmMonthId);
    }, 350);

    return () => clearTimeout(t);
  }, [showPm, pmMonthId, pmFilterState, pmFilterFrom, pmFilterTo, pmFilterReprog, pmSearch]);

  const handlePmOpenReprog = (it) => {
    if (!isAdmin && !isManager) return;
    const date = it?.reprogrammationDate ? String(it.reprogrammationDate).slice(0, 10) : '';
    const status = it?.reprogrammationStatus ? String(it.reprogrammationStatus).trim() : '';
    const reason = it?.reprogrammationReason ? String(it.reprogrammationReason) : '';
    setPmReprogItem(it || null);
    setPmReprogForm({ date, status, reason });
    setPmReprogError('');
    setPmReprogOpen(true);
  };

  const handlePmSaveReprog = async () => {
    if (!isAdmin && !isManager) return;
    if (!pmMonthId) {
      setPmReprogError('Mois introuvable.');
      return;
    }
    const it = pmReprogItem;
    const itemId = String(it?.id || '').trim();
    if (!itemId) {
      setPmReprogError('Ticket introuvable.');
      return;
    }

    const reprogrammationDate = String(pmReprogForm?.date || '').trim();
    const reprogrammationStatus = String(pmReprogForm?.status || '').trim();
    const reprogrammationReason = String(pmReprogForm?.reason || '').trim();

    if (reprogrammationDate && !/^\d{4}-\d{2}-\d{2}$/.test(reprogrammationDate)) {
      setPmReprogError('Date invalide.');
      return;
    }
    if (reprogrammationStatus && !['APPROVED', 'REJECTED', 'PENDING'].includes(reprogrammationStatus)) {
      setPmReprogError('Statut invalide.');
      return;
    }

    try {
      setPmReprogSaving(true);
      setPmReprogError('');
      await apiFetchJson(`/api/pm/months/${pmMonthId}/items`, {
        method: 'PATCH',
        body: JSON.stringify({
          id: itemId,
          reprogrammationDate: reprogrammationDate || null,
          reprogrammationStatus: reprogrammationStatus || null,
          reprogrammationReason: reprogrammationReason || null
        })
      });

      await loadPmItems(pmMonthId);
      await loadPmDashboard(pmMonthId);
      setPmReprogOpen(false);
      setPmReprogItem(null);
      setPmReprogForm({ date: '', status: '', reason: '' });
    } catch (e) {
      setPmReprogError(e?.message || 'Erreur serveur.');
    } finally {
      setPmReprogSaving(false);
    }
  };

  const loadPmImports = async (monthId) => {
    const data = await apiFetchJson(`/api/pm/months/${monthId}/imports`, { method: 'GET' });
    setPmImports(Array.isArray(data?.imports) ? data.imports : []);
  };

  const loadPmDashboard = async (monthId) => {
    const data = await apiFetchJson(`/api/pm/months/${monthId}/dashboard`, { method: 'GET' });
    setPmDashboard(data || null);
  };

  const refreshPmRetiredSites = async (monthId, yyyymm) => {
    const mId = String(monthId || '').trim();
    const month = String(yyyymm || '').trim();
    if (!mId || !month) {
      setPmRetiredSites(null);
      return null;
    }

    const authZone = String(authUser?.zone || '').trim();
    const role = String(authUser?.role || '').trim();
    const superAdmin = Boolean(role === 'admin' && authZone === 'BZV/POOL');
    const canAllZones = superAdmin || role === 'viewer' || role === 'controller' || role === 'manager_bzv_pool';

    const normalizeZone = (z) =>
      String(z || '')
        .trim()
        .toUpperCase()
        .replace(/\s*\/\s*/g, '/')
        .replace(/\s+/g, ' ');

    const normalizeSiteCode = (v) =>
      String(v || '')
        .replace(/[\u200B-\u200D\uFEFF]/g, '')
        .replace(/\u00A0/g, ' ')
        .trim()
        .toUpperCase()
        .replace(/\s+/g, '');

    const scopeZones = canAllZones ? ['BZV/POOL', 'PNR/KOUILOU', 'UPCN'] : authZone ? [authZone] : [];
    const scopeZonesNorm = scopeZones.map(normalizeZone).filter(Boolean);
    if (scopeZones.length === 0) {
      setPmRetiredSites(null);
      return null;
    }

    const normalizeType = (t) => String(t || '').trim().toLowerCase().replace(/\s+/g, '');
    const isFullPmwo = (maintenanceType, shortDescription) => {
      const v1 = normalizeType(maintenanceType);
      const v2 = normalizeType(shortDescription);
      const isFull = (v) => v === 'fullpmwo' || v.includes('fullpmwo') || v === 'epv1' || v.includes('epv1');
      return isFull(v1) || isFull(v2);
    };

    const [globalRes, clientRes] = await Promise.all([
      apiFetchJson(`/api/pm/months/${mId}/global-items`, { method: 'GET' }),
      apiFetchJson(`/api/pm/months/${mId}/items`, { method: 'GET' })
    ]);

    const globalItemsRaw = Array.isArray(globalRes?.items) ? globalRes.items : [];
    const clientItemsRaw = Array.isArray(clientRes?.items) ? clientRes.items : [];

    const sitesByCode = new Map(
      (Array.isArray(sites) ? sites : [])
        .filter(Boolean)
        .map((s) => {
          const code = normalizeSiteCode(s?.idSite);
          return [code, s];
        })
        .filter(([k]) => Boolean(k))
    );

    // Global: ensemble de sites (par zone scope)
    const globalSites = new Map();
    for (const it of globalItemsRaw) {
      const siteCode = normalizeSiteCode(it?.siteCode);
      if (!siteCode) continue;

      const localSite = sitesByCode.get(siteCode) || null;
      const zone = normalizeZone(localSite?.zone || it?.zone || it?.region || '');
      if (!zone) continue;
      if (!scopeZonesNorm.includes(zone)) continue;

      const key = `${zone}|${siteCode}`;
      if (!globalSites.has(key)) {
        globalSites.set(key, {
          siteCode,
          siteName: String(it?.siteName || localSite?.nameSite || '').trim(),
          technician: String(localSite?.technician || '').trim(),
          zone,
          maintenanceType: it?.maintenanceType || ''
        });
      }
    }

    // Client: ensemble de sites FullPMWO (par zone scope)
    const clientSites = new Set();
    for (const it of clientItemsRaw) {
      const siteCode = normalizeSiteCode(it?.siteCode);
      if (!siteCode) continue;

      const localSite = sitesByCode.get(siteCode) || null;
      const zone = normalizeZone(localSite?.zone || it?.zone || it?.region || '');
      if (!zone) continue;
      if (!scopeZonesNorm.includes(zone)) continue;

      if (!isFullPmwo(it?.maintenanceType, it?.shortDescription)) continue;

      const key = `${zone}|${siteCode}`;
      clientSites.add(key);
    }

    // Retirés = globalSites - clientSites (par siteCode)
    const items = [];
    const activeItems = [];
    for (const [key, g] of globalSites.entries()) {
      if (clientSites.has(key)) {
        activeItems.push({ siteCode: g.siteCode, zone: g.zone });
        continue;
      }
      items.push(g);
    }

    items.sort(
      (a, b) =>
        String(a.zone || '').localeCompare(String(b.zone || '')) ||
        String(a.siteCode || '').localeCompare(String(b.siteCode || ''))
    );

    const byZone = {};
    for (const z of scopeZonesNorm) byZone[z] = 0;
    for (const it of items) {
      const z = normalizeZone(it?.zone || '');
      if (!z) continue;
      byZone[z] = Number(byZone[z] || 0) + 1;
    }

    const payload = {
      month,
      scopeZones: scopeZonesNorm,
      total: items.length,
      byZone,
      items,
      activeItems
    };

    setPmRetiredSites(payload);
    return payload;
  };

  const handlePmExportRetiredSitesExcel = async ({ month, zone, items }) => {
    if (!canUsePm) return;
    const m = String(month || '').trim() || String(pmMonth || '').trim();
    const z = String(zone || '').trim();
    const list = Array.isArray(items) ? items : [];
    const ok = window.confirm(
      `Exporter les sites retirés en Excel ?\n\nMois: ${m || '-'}\nZone: ${z || 'Toutes'}\nSites: ${list.length}`
    );
    if (!ok) return;

    const rows = list.map((it) => ({
      Zone: String(it?.zone || '').trim(),
      Site: String(it?.siteCode || '').trim(),
      'Site Name': String(it?.siteName || '').trim(),
      Technicien: String(it?.technician || '').trim(),
      Type: String(it?.maintenanceType || '').trim() || 'FullPMWO'
    }));
    rows.push({ Zone: '', Site: 'TOTAL', 'Site Name': `${list.length} site(s) retiré(s)`, Technicien: '', Type: '' });

    const done = await runExport({
      label: 'Export Excel (sites retirés)…',
      fn: async () => {
        exportXlsx({
          fileBaseName: `PM_SITES_RETIRES_${m}_${z || 'TOUTES'}_${new Date().toISOString().split('T')[0]}`,
          sheets: [{ name: `RETIRES-${m}`, rows }]
        });
      }
    });
    if (done) alert('✅ Export Excel généré.');
  };
  

  const refreshPmAll = async (yyyymm) => {
    try {
      setPmBusy(true);
      setPmError('');
      setPmNotice('');
      setPmNocProgress(0);
      setPmNocStep('');
      setPmClientProgress(0);
      setPmClientStep('');
      const m = String(yyyymm || '').trim();
      const id = await ensurePmMonth(m);
      setPmMonth(m);
      setPmMonthId(id);
      if (isAdmin) {
        await loadPmMonths();
      }
      if (id) {
        await loadPmItems(id);
        await loadPmImports(id);
        await loadPmDashboard(id);
        await refreshPmRetiredSites(id, m);
      } else {
        setPmItems([]);
        setPmImports([]);
        setPmDashboard(null);
        setPmRetiredSites(null);
      }
    } catch (e) {
      setPmError(e?.message || 'Erreur serveur.');
    } finally {
      setPmBusy(false);
    }
  };

  const handlePmExportExcel = async () => {
    if (!canUsePm) return;
    const ok = window.confirm(`Exporter le suivi PM (${pmMonth}) en Excel ?`);
    if (!ok) return;

    const norm = (s) => String(s || '').trim().toLowerCase();
    const bucketForState = (state) => {
      const v = norm(state);
      if (v === 'closed complete' || v === 'closed') return 'closed';
      if (v === 'awaiting closure' || v === 'awaiting') return 'awaiting';
      if (v === 'work in progress' || v === 'wip') return 'wip';
      return 'assigned';
    };

    const dateEq = (isoOrYmd, ymd) => {
      if (!ymd) return true;
      const d = isoOrYmd ? String(isoOrYmd).slice(0, 10) : '';
      return d === String(ymd).slice(0, 10);
    };

    const normStatus = (s) => {
      const v = String(s || '').trim().toLowerCase();
      if (!v) return '';
      if (v === 'approved' || v === 'ok' || v === 'yes' || v === 'oui' || v === 'validee' || v === 'validée' || v === 'approuvee' || v === 'approuvée') {
        return 'APPROVED';
      }
      if (v === 'rejected' || v === 'ko' || v === 'no' || v === 'non' || v === 'rejete' || v === 'rejeté' || v === 'rejetee' || v === 'rejetée' || v === 'refusee' || v === 'refusée') {
        return 'REJECTED';
      }
      if (v === 'pending' || v === 'attente' || v === 'en attente' || v === 'waiting') return 'PENDING';
      return '';
    };

    const effectiveReprogStatus = (it) => {
      const explicit = normStatus(it?.reprogrammationStatus);
      if (explicit) return explicit;
      const hasDate = !!String(it?.reprogrammationDate || '').trim();
      const hasReason = !!String(it?.reprogrammationReason || '').trim();
      if (hasDate) return 'APPROVED';
      if (hasReason) return 'PENDING';
      return '';
    };

    const search = String(pmSearch || '').trim().toLowerCase();
    const exportItems = (Array.isArray(pmItems) ? pmItems : []).filter((it) => {
      if (pmFilterType && pmFilterType !== 'all') {
        if (String(it?.maintenanceType || '').trim() !== String(pmFilterType)) return false;
      }
      if (pmFilterZone && pmFilterZone !== 'all') {
        if (String(it?.zone || '').trim() !== String(pmFilterZone)) return false;
      }
      if (pmFilterFrom) {
        const d = it?.scheduledWoDate ? String(it.scheduledWoDate).slice(0, 10) : '';
        if (d && d < String(pmFilterFrom).slice(0, 10)) return false;
      }
      if (pmFilterTo) {
        const d = it?.scheduledWoDate ? String(it.scheduledWoDate).slice(0, 10) : '';
        if (d && d > String(pmFilterTo).slice(0, 10)) return false;
      }
      if (pmFilterReprog && pmFilterReprog !== 'all') {
        const st = effectiveReprogStatus(it);
        if (pmFilterReprog === 'approved' && st !== 'APPROVED') return false;
        if (pmFilterReprog === 'rejected' && st !== 'REJECTED') return false;
        if (pmFilterReprog === 'pending' && st !== 'PENDING') return false;
      }
      if (search) {
        const hay = [
          it?.number,
          it?.siteName,
          it?.siteCode,
          it?.region,
          it?.zone,
          it?.maintenanceType,
          it?.assignedTo,
          it?.shortDescription,
          it?.reprogrammationReason,
          it?.reprogrammationStatus
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!hay.includes(search)) return false;
      }
      if (pmFilterState && pmFilterState !== 'all') {
        if (bucketForState(it?.state) !== pmFilterState) return false;
      }
      return true;
    });

    const rows = exportItems.map((it) => ({
      'Zone': it.zone || '',
      'Region': it.region || '',
      'Site': it.siteCode || '',
      'Site Name': it.siteName || '',
      'Short description': it.shortDescription || '',
      'Maintenance Type': it.maintenanceType || '',
      'Number': it.number || '',
      'Assigned to': it.assignedTo || '',
      'Scheduled WO Date': it.scheduledWoDate || '',
      'Date of closing': it.closedAt || '',
      'Statut reprogrammation': effectiveReprogStatus(it) || '',
      'Reprogrammation': it.reprogrammationDate || '',
      'Raisons': it.reprogrammationReason || '',
      'State': it.state || ''
    }));

    const done = await runExport({
      label: 'Export Excel (PM)…',
      fn: async () => {
        exportXlsx({
          fileBaseName: `PM_${pmMonth}_${new Date().toISOString().split('T')[0]}`,
          sheets: [{ name: `PM-${pmMonth}`, rows }]
        });
      }
    });
    if (done) alert('✅ Export Excel généré.');
  };

  const deleteBasePlanFromDb = async () => {
    if (!isAdmin) return;

    const defaultMonth = (() => {
      const t = String(basePlanTargetMonth || '').trim();
      if (/^\d{4}-\d{2}$/.test(t)) return t;
      return `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}`;
    })();
    const month = String(window.prompt('Mois à supprimer (YYYY-MM)', defaultMonth) || '').trim();
    if (!month) return;
    if (!/^\d{4}-\d{2}$/.test(month)) {
      alert('Mois invalide (YYYY-MM).');
      return;
    }

    const ok = window.confirm(
      `Supprimer définitivement le planning de base en DB pour ${month} ?\n\nCette action supprime aussi toutes les lignes (items).`
    );
    if (!ok) return;

    setBasePlanBusy(true);
    setBasePlanProgress(20);
    try {
      const plansRes = await apiFetchJson('/api/pm/base-plans', { method: 'GET' });
      const plans = Array.isArray(plansRes?.plans) ? plansRes.plans : [];
      const plan = plans.find((p) => String(p?.month || '').trim() === month) || null;
      if (!plan?.id) {
        const available = plans
          .map((p) => String(p?.month || '').trim())
          .filter(Boolean)
          .join(', ');
        throw new Error(`Planning de base introuvable pour ${month}.${available ? `\n\nMois disponibles: ${available}` : ''}`);
      }

      setBasePlanProgress(60);
      await runOp(`Suppression du planning de base ${month}…`, async () => {
        await apiFetchJson(`/api/pm/base-plans/${String(plan.id)}`, { method: 'DELETE' });
      });
      setBasePlanProgress(100);

      // Après suppression DB, on réinitialise l'UI du planning de base pour éviter les confusions
      setBasePlanPreview([]);
      setBasePlanErrors([]);
      setBasePlanBaseRows([]);

      alert(`✅ Planning de base supprimé (${month}).`);
    } catch (e) {
      alert(e?.message || 'Erreur serveur.');
    } finally {
      setTimeout(() => {
        setBasePlanBusy(false);
        setBasePlanProgress(0);
      }, 300);
    }
  };

  const basePlanNormalizeYmd = (value) => {
    if (!value && value !== 0) return '';
    if (typeof value === 'number') {
      try {
        const d = XLSX.SSF.parse_date_code(value);
        if (!d || !d.y || !d.m || !d.d) return '';
        return `${d.y}-${String(d.m).padStart(2, '0')}-${String(d.d).padStart(2, '0')}`;
      } catch {
        return '';
      }
    }
    const s = String(value || '').trim();
    if (!s) return '';
    const m1 = s.match(/(\d{4})[-/](\d{2})[-/](\d{2})/);
    if (m1) {
      const dd = m1[1];
      const mm = m1[2];
      const yyyy = m1[3];
      return `${yyyy}-${mm}-${dd}`;
    }

    const fr = s.match(/(\d{2})\/(\d{2})\/(\d{4})/);
    if (fr) {
      const dd = fr[1];
      const mm = fr[2];
      const yyyy = fr[3];
      return `${yyyy}-${mm}-${dd}`;
    }

    return '';
  };

  const getNextMonthYyyyMm = (d) => {
    const dt = d instanceof Date ? d : new Date();
    const year = dt.getFullYear();
    const month = dt.getMonth();
    const next = new Date(year, month + 1, 1);
    return `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}`;
  };

  const basePlanSplitCell = (value) => {
    const s = String(value ?? '').trim();
    if (!s) return [];
    const parts = s
      .split(/\s*(?:\r?\n|\+|;|,|\/|\\|\||\bet\b|&|\s-\s)\s*/i)
      .map((p) => String(p || '').trim())
      .filter(Boolean);
    if (parts.length <= 1) return [s];
    return parts;
  };

  const handleImportBasePlanExcel = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const ok = window.confirm(`Importer le fichier base (planning) ?\n\nFichier: ${file?.name || ''}`);
    if (!ok) {
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    setBasePlanBusy(true);
    setBasePlanProgress(10);
    setBasePlanErrors([]);
    setBasePlanPreview([]);

    reader.onload = async (event) => {
      try {
        setBasePlanProgress(25);
        const data = new Uint8Array(event.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(sheet);

        const arr = Array.isArray(jsonData) ? jsonData : [];
        const rows = [];

        for (let idx = 0; idx < arr.length; idx += 1) {
          const row = arr[idx];

          const rawSiteCode = String(pmGet(row, 'Site', 'Site (id)', 'Site id', 'Site Code') || '').trim();
          const rawSiteName = String(pmGet(row, 'Site Name', 'Site name', 'Name Site', 'Nom du site') || '').trim();

          let siteCode = rawSiteCode;
          let siteName = rawSiteName;

          const resolved = findSite(rawSiteCode, rawSiteName || rawSiteCode);
          if (resolved?.idSite) {
            siteCode = String(resolved.idSite).trim();
            if (!siteName) siteName = String(resolved?.nameSite || '').trim();
          }

          const assignedTo = String(pmGet(row, 'Assigned to', 'Assigned To', 'NOM TECHNICIEN', 'Nom Technicien') || '').trim();
          const shortDescription = String(pmGet(row, 'Short description', 'Short Description', 'Description') || '').trim();

          const scheduledWoDate = pmNormalizeDate(pmGet(row, 'Scheduled WO Date', 'Scheduled Wo Date', 'Scheduled date', 'Scheduled Date', 'Date'));
          const epv2 = pmNormalizeDate(pmGet(row, 'EPV2'));
          const epv3 = pmNormalizeDate(pmGet(row, 'EPV3'));

          const pairGroup = String(pmGet(row, 'PairGroup', 'Pair Group', 'Paire', 'Paire Site', 'Pair Site') || '').trim();

          if (!siteCode && !siteName) continue;

          rows.push({
            siteCode: rawSiteCode,
            siteName: rawSiteName,
            region: String(pmGet(row, 'Region', 'region') || '').trim(),
            zone: String(pmGet(row, 'Zone', 'zone', 'Region', 'region') || '').trim(),
            assignedTo,
            shortDescription,
            scheduledWoDate,
            epv2,
            epv3,
            pairGroup,
            importOrder: idx,
            _row: idx + 2
          });
        }

        if (rows.length === 0) {
          throw new Error('Aucune ligne exploitable trouvée dans le fichier base.');
        }

        setBasePlanBaseRows(rows);

        if (!String(basePlanTargetMonth || '').trim()) {
          setBasePlanTargetMonth(getNextMonthYyyyMm(currentMonth));
        }

        setBasePlanProgress(100);
        setPmNotice(`✅ Fichier base importé (${rows.length} lignes).`);
      } catch (err) {
        setBasePlanErrors([err?.message || 'Erreur lors de l\'import du fichier base.']);
      } finally {
        setTimeout(() => {
          setBasePlanBusy(false);
          setBasePlanProgress(0);
        }, 300);
      }
    };

    reader.readAsArrayBuffer(file);
    e.target.value = '';
  };

  const isBzvPoolZone = (zoneOrRegion) => {
    const z = String(zoneOrRegion || '').toLowerCase();
    return z.includes('bzv') || z.includes('pool');
  };

  const handlePmClientImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const ok = window.confirm(
      `Confirmer l'import du retour client ?\n\nCe fichier va remplacer le planning du mois PM ${pmMonth} et permettra le suivi via NOC.\n\nFichier: ${file?.name || ''}`
    );
    if (!ok) {
      e.target.value = '';
      return;
    }

    const normalizeType = (t) => {
      const s = String(t || '').trim().toLowerCase();
      if (!s) return '';
      if (s.includes('fullpm') || s.includes('pmwo')) return 'fullpmwo';
      if (s.includes('dg')) return 'dg';
      if (s.includes('air') || s.includes('conditioning') || s.includes('clim')) return 'air';
      return s;
    };

    const normalizeYmd = (v) => String(v || '').slice(0, 10);

    const normSiteName = (s) =>
      String(s || '')
        .replace(/[\u200B-\u200D\uFEFF]/g, '')
        .replace(/\u00A0/g, ' ')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .toLowerCase()
        .replace(/\s+/g, ' ');

    const reader = new FileReader();
    const op = startOperation(`Import retour client PM — ${pmMonth}…`, file?.name || '');
    setPmBusy(true);
    setPmError('');
    setPmNotice('');
    setPmClientCompare(null);
    setPmClientProgress(5);
    setPmClientStep('Lecture du fichier…');

    reader.onload = async (event) => {
      try {
        setPmClientProgress(20);
        setPmClientStep('Analyse Excel…');

        const data = new Uint8Array(event.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(sheet);

        setPmClientProgress(40);
        setPmClientStep('Chargement planning de base…');

        const plansRes = await apiFetchJson('/api/pm/base-plans', { method: 'GET' });
        const plans = Array.isArray(plansRes?.plans) ? plansRes.plans : [];

        const basePlan = plans.find((p) => String(p?.month || '').trim() === String(pmMonth || '').trim()) || null;

        let baseItems = [];
        if (basePlan?.id) {
          const itemsRes = await apiFetchJson(`/api/pm/base-plans/${String(basePlan.id)}/items`, { method: 'GET' });
          baseItems = Array.isArray(itemsRes?.items) ? itemsRes.items : [];
        } else {
          baseItems = [];
        }

        const siteByIdSite = new Map(
          (Array.isArray(sites) ? sites : [])
            .filter(Boolean)
            .map((s) => [String(s?.idSite || '').trim(), s])
            .filter(([k]) => Boolean(k))
        );
        const siteByName = new Map(
          (Array.isArray(sites) ? sites : [])
            .filter(Boolean)
            .map((s) => [normSiteName(s?.nameSite), s])
            .filter(([k]) => Boolean(k))
        );

        const findSite = (siteCode, siteName) => {
          const code = String(siteCode || '').trim();
          if (code) {
            const byCode = siteByIdSite.get(code);
            if (byCode) return byCode;
          }
          const nm = normSiteName(siteName);
          if (nm) {
            const byName = siteByName.get(nm);
            if (byName) return byName;
          }
          return null;
        };

        setPmClientProgress(60);
        setPmClientStep('Préparation comparaison…');

        const parseClientRows = () => {
          const out = [];
          const arr = Array.isArray(jsonData) ? jsonData : [];
          for (let idx = 0; idx < arr.length; idx += 1) {
            const row = arr[idx];

            const rawSiteCode = pmGet(row, 'Site (id)', 'Site', 'Site id', 'Site Code', 'Site (Id)');
            const rawSiteName = pmGet(row, 'Site Name', 'Site name', 'Name Site');
            const rawNumber = pmGet(row, 'Number', 'Ticket', 'Ticket Number');
            const rawType = pmGet(row, 'Maintenance Type', 'Maintenance type', 'Type') || pmInferType(row);
            const rawDate = pmNormalizeDate(pmGet(row, 'Scheduled WO Date', 'Scheduled Wo Date', 'Scheduled date', 'Scheduled Date', 'Date'));
            const shortDescription = String(pmGet(row, 'Short description', 'Short Description', 'Description') || '').trim();
            const assignedTo = String(pmGet(row, 'Assigned to', 'Assigned To') || '').trim();
            const rawZone = pmGet(row, 'Zone', 'zone', 'Region', 'region');
            const zone = String(rawZone || '').trim();
            const codes = basePlanSplitCell(rawSiteCode);
            const names = basePlanSplitCell(rawSiteName);
            const nums = basePlanSplitCell(rawNumber);
            const n = Math.max(codes.length, names.length, nums.length, 1);
            for (let i = 0; i < Math.min(n, 2); i += 1) {
              let siteCode = String(codes[i] || codes[0] || '').trim();
              let siteName = String(names[i] || names[0] || '').trim();
              const number = String(nums[i] || nums[0] || '').trim();
              if (!siteCode && !siteName) continue;

              const resolved = findSite(siteCode, siteName || siteCode);
              if (resolved?.idSite) {
                siteCode = String(resolved.idSite).trim();
                if (!siteName) siteName = String(resolved?.nameSite || '').trim();
              }

              out.push({
                number,
                siteCode,
                siteName,
                maintenanceType: String(rawType || '').trim(),
                scheduledWoDate: rawDate,
                shortDescription,
                assignedTo,
                zone,
                _row: idx + 2
              });
            }
          }
          return out;
        };

        const clientRows = parseClientRows();

        const numberSeen = new Set();
        for (const r of clientRows) {
          const n = String(r?.number || '').trim();
          if (!n) {
            throw new Error(`Ticket manquant (Number) dans le fichier retour client (ligne Excel ${r?._row || '?'}).`);
          }
          if (numberSeen.has(n)) {
            throw new Error(
              `Doublon de ticket (Number) dans le fichier retour client: '${n}'.\n\nChaque ligne (site) doit avoir un ticket unique, y compris en cas de paire.`
            );
          }
          numberSeen.add(n);
        }

        const baseMap = new Map();
        for (const it of baseItems) {
          const siteCode = String(it?.siteCode || '').trim();
          const date = normalizeYmd(it?.plannedDate);
          const t = normalizeType(it?.recommendedMaintenanceType);
          if (!siteCode || !date || !t) continue;
          const key = `${siteCode}|${date}|${t}`;
          baseMap.set(key, it);
        }

        const clientMap = new Map();
        for (const it of clientRows) {
          const siteCode = String(it?.siteCode || '').trim();
          const date = normalizeYmd(it?.scheduledWoDate);
          const t = normalizeType(it?.maintenanceType);
          if (!siteCode || !date || !t) continue;
          const key = `${siteCode}|${date}|${t}`;
          clientMap.set(key, it);
        }

        const retained = [];
        const removed = [];
        const added = [];

        for (const [key, b] of baseMap.entries()) {
          const c = clientMap.get(key);
          if (c) {
            retained.push({
              siteCode: b.siteCode,
              siteName: b.siteName,
              plannedDate: normalizeYmd(b.plannedDate),
              maintenanceType: b.recommendedMaintenanceType,
              assignedTo: b.assignedTo,
              number: c.number || ''
            });
          } else {
            removed.push({
              siteCode: b.siteCode,
              siteName: b.siteName,
              plannedDate: normalizeYmd(b.plannedDate),
              maintenanceType: b.recommendedMaintenanceType,
              assignedTo: b.assignedTo
            });
          }
        }

        for (const [key, c] of clientMap.entries()) {
          if (baseMap.has(key)) continue;
          const s = findSite(c.siteCode, c.siteName);
          added.push({
            siteCode: c.siteCode,
            siteName: String(c.siteName || s?.nameSite || '').trim(),
            plannedDate: normalizeYmd(c.scheduledWoDate),
            maintenanceType: c.maintenanceType,
            assignedTo: String(c.assignedTo || s?.technician || '').trim(),
            number: c.number || ''
          });
        }

        retained.sort((a, b) => String(a.plannedDate).localeCompare(String(b.plannedDate)) || String(a.siteCode).localeCompare(String(b.siteCode)));
        removed.sort((a, b) => String(a.plannedDate).localeCompare(String(b.plannedDate)) || String(a.siteCode).localeCompare(String(b.siteCode)));
        added.sort((a, b) => String(a.plannedDate).localeCompare(String(b.plannedDate)) || String(a.siteCode).localeCompare(String(b.siteCode)));

        setPmClientCompare({
          month: pmMonth,
          basePlanId: basePlan?.id ? String(basePlan.id) : '',
          baseCount: baseMap.size,
          clientCount: clientMap.size,
          retained,
          removed,
          added
        });

        setPmClientProgress(75);
        setPmClientStep('Construction planning mensuel…');

        const items = [];
        for (const r of clientRows) {
          const number = String(r?.number || '').trim();
          if (!number) continue;
          const siteCode = String(r?.siteCode || '').trim();
          const date = normalizeYmd(r?.scheduledWoDate);
          if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
            throw new Error(`Date invalide dans le fichier retour client (ligne Excel ${r?._row || '?'}): '${String(r?.scheduledWoDate || '')}'.`);
          }
          const t = normalizeType(r?.maintenanceType);
          const key = `${siteCode}|${date}|${t}`;
          const b = baseMap.get(key) || null;
          const s = b ? null : findSite(siteCode, r?.siteName);
          items.push({
            number,
            siteCode: siteCode || String(b?.siteCode || s?.idSite || '').trim(),
            siteName: String(b?.siteName || r?.siteName || s?.nameSite || '').trim(),
            region: String(b?.region || s?.region || s?.zone || r?.zone || '').trim(),
            zone: String(b?.zone || b?.region || s?.zone || s?.region || r?.zone || '').trim(),
            shortDescription: String(r?.shortDescription || b?.shortDescription || '').trim(),
            maintenanceType: String(r?.maintenanceType || b?.recommendedMaintenanceType || '').trim(),
            scheduledWoDate: date,
            assignedTo: String(b?.assignedTo || r?.assignedTo || s?.technician || '').trim(),
            state: 'Assigned',
            closedAt: '',
            reprogrammationDate: '',
            reprogrammationReason: '',
            reprogrammationStatus: ''
          });
        }

        if (items.length === 0) {
          throw new Error('Aucune ligne exploitable trouvée dans le fichier retour client (tickets manquants ?).');
        }

        setPmClientProgress(85);
        setPmClientStep('Enregistrement planning mensuel…');
        op.update({ detail: `Enregistrement de ${items.length} ticket(s)…` });

        const monthId = pmMonthId || (await ensurePmMonth(pmMonth));
        setPmMonthId(monthId);
        await apiFetchJson(`/api/pm/months/${monthId}/client-import`, {
          method: 'POST',
          body: JSON.stringify({ filename: file?.name || null, items })
        });

        setPmClientProgress(95);
        setPmClientStep('Rafraîchissement…');

        await loadPmMonths();
        await loadPmItems(monthId);
        await loadPmImports(monthId);
        await loadPmDashboard(monthId);
        const retiredPayload = await refreshPmRetiredSites(monthId, pmMonth);

        if (retiredPayload && (authUser?.role === 'admin' || authUser?.role === 'manager')) {
          const retiredSites = (Array.isArray(retiredPayload?.items) ? retiredPayload.items : []).map((it) => ({
            zone: it?.zone,
            siteCode: it?.siteCode
          }));

          const activeSites = (Array.isArray(retiredPayload?.activeItems) ? retiredPayload.activeItems : []).map((it) => ({
            zone: it?.zone,
            siteCode: it?.siteCode
          }));

          if (retiredSites.length || activeSites.length) {
            await apiFetchJson('/api/sites/apply-retired-from-pm', {
              method: 'POST',
              body: JSON.stringify({
                scopeZones: retiredPayload?.scopeZones || [],
                retiredSites,
                activeSites
              })
            });

            await loadData();
          }
        }

        setPmClientProgress(100);
        setPmClientStep('Terminé');
        op.done(`${items.length} tickets — Retenus: ${retained.length} • Retirés: ${removed.length} • Ajouts: ${added.length}`);
        setPmNotice(
          `✅ Retour client importé. Planning mensuel mis à jour (${items.length} tickets). Retenus: ${retained.length} • Retirés: ${removed.length} • Ajouts: ${added.length}`
        );
      } catch (err) {
        op.dismiss();
        setPmClientProgress(0);
        setPmClientStep('');
        setPmError(err?.message || 'Erreur lors de l\'import retour client.');
      } finally {
        op.dismiss();
        setPmBusy(false);
      }
    };

    reader.readAsArrayBuffer(file);
    e.target.value = '';
  };

  const handlePmGlobalImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const ok = window.confirm(
      `Confirmer l'import du planning PM global ?\n\nCe fichier va être enregistré en base (par zone) pour le mois ${pmMonth} et sera comparé automatiquement au retour client.\n\nFichier: ${file?.name || ''}`
    );
    if (!ok) {
      e.target.value = '';
      return;
    }

    const normSiteName = (s) =>
      String(s || '')
        .replace(/[\u200B-\u200D\uFEFF]/g, '')
        .replace(/\u00A0/g, ' ')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .toLowerCase()
        .replace(/\s+/g, ' ');

    const siteByIdSite = new Map(
      (Array.isArray(sites) ? sites : [])
        .filter(Boolean)
        .map((s) => [String(s?.idSite || '').trim(), s])
        .filter(([k]) => Boolean(k))
    );
    const siteByName = new Map(
      (Array.isArray(sites) ? sites : [])
        .filter(Boolean)
        .map((s) => [normSiteName(s?.nameSite), s])
        .filter(([k]) => Boolean(k))
    );

    const findSite = (siteCode, siteName) => {
      const code = String(siteCode || '').trim();
      if (code) {
        const byCode = siteByIdSite.get(code);
        if (byCode) return byCode;
      }
      const nm = normSiteName(siteName);
      if (nm) {
        const byName = siteByName.get(nm);
        if (byName) return byName;
      }
      return null;
    };

    const reader = new FileReader();
    const opGlobal = startOperation(`Import planning PM global — ${pmMonth}…`, file?.name || '');
    setPmBusy(true);
    setPmError('');
    setPmNotice('');
    setPmGlobalCompare(null);
    setPmGlobalProgress(5);
    setPmGlobalStep('Lecture du fichier…');

    reader.onload = async (event) => {
      try {
        setPmGlobalProgress(20);
        setPmGlobalStep('Analyse Excel…');

        const data = new Uint8Array(event.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(sheet);

        const monthId = pmMonthId || (await ensurePmMonth(pmMonth));
        setPmMonthId(monthId);

        setPmGlobalProgress(40);
        setPmGlobalStep('Préparation des lignes…');

        const rows = [];
        const arr = Array.isArray(jsonData) ? jsonData : [];
        for (let idx = 0; idx < arr.length; idx += 1) {
          const row = arr[idx];

          const rawSiteCode = String(pmGet(row, 'Site', 'Site (id)', 'Site id', 'Site Code') || '').trim();
          const rawSiteName = String(pmGet(row, 'Site Name', 'Site name', 'Name Site', 'Nom du site') || '').trim();

          let siteCode = rawSiteCode;
          let siteName = rawSiteName;

          const resolved = findSite(rawSiteCode, rawSiteName || rawSiteCode);
          if (resolved?.idSite) {
            siteCode = String(resolved.idSite).trim();
            if (!siteName) siteName = String(resolved?.nameSite || '').trim();
          }

          const maintenanceType = String(pmGet(row, 'Maintenance Type', 'Maintenance type', 'Type') || '').trim();
          const scheduledWoDate = pmNormalizeDate(
            pmGet(row, 'Scheduled WO Date', 'Scheduled Wo Date', 'Scheduled date', 'Scheduled Date', 'Date')
          );
          const assignedTo = String(pmGet(row, 'Assigned to', 'Assigned To') || '').trim();
          const shortDescription = String(pmGet(row, 'Short description', 'Short Description', 'Description') || '').trim();
          const number = String(pmGet(row, 'Number', 'Ticket', 'Ticket Number') || '').trim();

          const zone = String(pmGet(row, 'Zone', 'zone', 'Region', 'region') || '').trim();
          const region = String(pmGet(row, 'Region', 'region') || '').trim();
          const state = String(pmGet(row, 'State') || '').trim();
          const epv2 = pmNormalizeDate(pmGet(row, 'EPV2'));
          const epv3 = pmNormalizeDate(pmGet(row, 'EPV3'));
          const pairSiteCode = String(pmGet(row, 'Paire Site', 'Pair Site', 'Pair') || '').trim();

          if (!siteCode && !siteName) continue;
          if (!siteCode) continue;

          rows.push({
            number,
            siteCode,
            siteName,
            region,
            zone,
            shortDescription,
            maintenanceType,
            scheduledWoDate,
            assignedTo,
            state,
            epv2,
            epv3,
            pairSiteCode,
            _row: idx + 2
          });
        }

        const items = rows.map((r) => ({
          number: String(r.number || '').trim() || null,
          siteCode: String(r.siteCode || '').trim(),
          siteName: String(r.siteName || '').trim(),
          region: String(r.region || '').trim() || null,
          zone: String(r.zone || '').trim() || null,
          shortDescription: String(r.shortDescription || '').trim() || null,
          maintenanceType: String(r.maintenanceType || '').trim(),
          scheduledWoDate: String(r.scheduledWoDate || '').trim(),
          assignedTo: String(r.assignedTo || '').trim() || null,
          state: String(r.state || '').trim() || null,
          epv2: String(r.epv2 || '').trim() || null,
          epv3: String(r.epv3 || '').trim() || null,
          pairSiteCode: String(r.pairSiteCode || '').trim() || null
        }));

        if (items.length === 0) {
          throw new Error('Aucune ligne exploitable trouvée dans le fichier planning PM global.');
        }

        setPmGlobalProgress(60);
        setPmGlobalStep('Enregistrement planning PM global…');
        opGlobal.update({ detail: `Enregistrement de ${items.length} ligne(s)…` });

        await apiFetchJson(`/api/pm/months/${monthId}/global-import`, {
          method: 'POST',
          body: JSON.stringify({ filename: file?.name || null, items })
        });

        setPmGlobalProgress(95);
        setPmGlobalStep('Rafraîchissement…');

        await loadPmMonths();
        await loadPmImports(monthId);
        await loadPmDashboard(monthId);
        await refreshPmRetiredSites(monthId, pmMonth);
        await loadPmItems(monthId);

        setPmGlobalProgress(100);
        setPmGlobalStep('Terminé');
        opGlobal.done(`${items.length} ligne(s) importées.`);
        setPmNotice(`✅ Planning PM global importé (${items.length} lignes).`);
      } catch (err) {
        opGlobal.dismiss();
        setPmGlobalProgress(0);
        setPmGlobalStep('');
        setPmError(err?.message || 'Erreur lors de l’import planning PM global.');
      } finally {
        opGlobal.dismiss();
        setPmBusy(false);
      }
    };

    reader.readAsArrayBuffer(file);
    e.target.value = '';
  };

  const generateBasePlanPreview = async () => {
    if (!isAdmin) return;
    const month = getNextMonthYyyyMm(currentMonth);

    setBasePlanTargetMonth(month);

    const baseRows = Array.isArray(basePlanBaseRows) ? basePlanBaseRows : [];
    if (baseRows.length === 0) {
      alert('Veuillez d\'abord importer le fichier base.');
      return;
    }

    // TODO: Implémenter une nouvelle logique simple de répartition des dates EPVs
    // Pour l'instant, on vide simplement les erreurs et le preview
    setBasePlanErrors([]);
    setBasePlanPreview([]);

    alert(`⚠️ Ancien algorithme supprimé. Nouvelle logique simple à implémenter pour ${month}.`);
  };

  const saveBasePlanToDb = async () => {
    if (!isAdmin) return;
    const month = String(basePlanTargetMonth || '').trim();
    const items = Array.isArray(basePlanPreview) ? basePlanPreview : [];
    if (!/^\d{4}-\d{2}$/.test(month) || items.length === 0) {
      alert('Aucun planning à enregistrer.');
      return;
    }
    const ok = window.confirm(`Enregistrer le planning de base (mois ${month}) en base de données ?`);
    if (!ok) return;

    setBasePlanBusy(true);
    setBasePlanProgress(15);
    const op = startOperation(`Enregistrement du planning de base ${month}…`);
    try {
      const planRes = await apiFetchJson('/api/pm/base-plans', { method: 'POST', body: JSON.stringify({ month }) });
      const finalPlanId = String(planRes?.plan?.id || '').trim();
      if (!finalPlanId) throw new Error('Plan ID introuvable.');
      setBasePlanProgress(45);

      const payloadItems = items.map((it) => ({
        siteId: it.siteId,
        siteCode: it.siteCode,
        siteName: it.siteName,
        region: it.region,
        zone: it.zone,
        assignedTo: it.assignedTo,
        pairGroup: it.pairGroup,
        epvSlot: it.epvSlot,
        shortDescription: it.shortDescription,
        recommendedMaintenanceType: it.recommendedMaintenanceType,
        plannedDate: it.plannedDate,
        state: 'Planned'
      }));
      op.update({ detail: `Enregistrement de ${payloadItems.length} ligne(s)…` });
      await apiFetchJson(`/api/pm/base-plans/${finalPlanId}/items`, { method: 'POST', body: JSON.stringify({ items: payloadItems }) });
      setBasePlanProgress(100);
      op.done(`${payloadItems.length} ligne(s) enregistrées.`);
      alert('✅ Planning de base enregistré.');
    } catch (e) {
      op.dismiss();
      alert(e?.message || 'Erreur serveur.');
    } finally {
      setTimeout(() => {
        setBasePlanBusy(false);
        setBasePlanProgress(0);
      }, 300);
    }
  };

  const exportBasePlanPreviewExcel = async () => {
    const month = String(basePlanTargetMonth || '').trim();
    const items = Array.isArray(basePlanPreview) ? basePlanPreview : [];
    if (!/^\d{4}-\d{2}$/.test(month) || items.length === 0) {
      alert('Aucun planning à exporter.');
      return;
    }
    const done = await runExport({
      label: 'Export Excel (planning base)…',
      fn: async () => {
        const normYmd = (v) => {
          const s = v == null ? '' : String(v).trim();
          const head = s.slice(0, 10);
          return /^\d{4}-\d{2}-\d{2}$/.test(head) ? head : '';
        };

        const bySite = new Map();
        const sortedItems = items
          .slice()
          .sort((a, b) => {
            const oa = Number(a?.importOrder ?? 0);
            const ob = Number(b?.importOrder ?? 0);
            if (oa !== ob) return oa - ob;
            const da = String(a?.plannedDate || '').localeCompare(String(b?.plannedDate || ''));
            if (da !== 0) return da;
            return String(a?.siteCode || '').localeCompare(String(b?.siteCode || ''));
          });

        for (const it of sortedItems) {
          const siteCode = String(it?.siteCode || '').trim();
          const siteName = String(it?.siteName || '').trim();
          const key = siteCode || siteName;
          if (!key) continue;

          if (!bySite.has(key)) {
            bySite.set(key, {
              siteCode,
              siteName,
              region: String(it?.region || it?.zone || '').trim(),
              assignedTo: String(it?.assignedTo || '').trim(),
              number: String(it?.number || '').trim(),
              dateOfClosing: String(it?.dateOfClosing || '').trim(),
              state: String(it?.state || '').trim(),
              pairGroup: String(it?.pairGroup || '').trim(),
              shortDescription: '',
              scheduledWoDate: '',
              epv2: '',
              epv3: '',
              _order: Number(it?.importOrder ?? 0)
            });
          }

          const row = bySite.get(key);
          row._order = Math.min(row._order, Number(it?.importOrder ?? 0));
          if (!row.siteCode) row.siteCode = siteCode;
          if (!row.siteName) row.siteName = siteName;
          if (!row.region) row.region = String(it?.region || it?.zone || '').trim();
          if (!row.assignedTo) row.assignedTo = String(it?.assignedTo || '').trim();
          if (!row.number) row.number = String(it?.number || '').trim();
          if (!row.dateOfClosing) row.dateOfClosing = String(it?.dateOfClosing || '').trim();
          if (!row.state) row.state = String(it?.state || '').trim();
          if (!row.pairGroup) row.pairGroup = String(it?.pairGroup || '').trim();

          const slot = String(it?.epvSlot || '').trim().toUpperCase();
          const plannedDate = normYmd(it?.plannedDate);
          if (slot === 'EPV1' || slot === 'PM' || slot === 'MANUAL') {
            if (!row.scheduledWoDate && plannedDate) row.scheduledWoDate = plannedDate;
            if (!row.shortDescription) row.shortDescription = String(it?.shortDescription || '').trim();
          }
          if (slot === 'EPV2' && plannedDate) row.epv2 = plannedDate;
          if (slot === 'EPV3' && plannedDate) row.epv3 = plannedDate;
        }

        const rows = Array.from(bySite.values())
          .sort((a, b) => {
            const oa = Number(a?._order ?? 0);
            const ob = Number(b?._order ?? 0);
            if (oa !== ob) return oa - ob;
            return String(a.siteCode || a.siteName || '').localeCompare(String(b.siteCode || b.siteName || ''));
          })
          .map((r) => ({
            Site: r.siteCode || '',
            'Site Name': r.siteName || '',
            Region: r.region || '',
            'Short description': r.shortDescription || '',
            Number: r.number || '',
            'Assigned to': r.assignedTo || '',
            'Scheduled WO Date': r.scheduledWoDate || '',
            'Date of closing': r.dateOfClosing || '',
            State: r.state || '',
            PairGroup: r.pairGroup || '',
            EPV2: r.epv2 || '',
            EPV3: r.epv3 || ''
          }));

        exportXlsx({
          fileBaseName: `Planning_Base_${month}_${new Date().toISOString().slice(0, 10)}`,
          sheets: [{ name: `BASE-${month}`, rows }]
        });
      }
    });
    if (done) alert('✅ Export Excel généré.');
  };

  const handlePmExportReprogExcel = async () => {
    if (!canUsePm) return;
    const ok = window.confirm(`Exporter les maintenances reprogrammées (${pmMonth}) en Excel ?`);
    if (!ok) return;

    const exportDayYmd = String(pmReprogExportDate || '').trim().slice(0, 10);

    const normStatus = (s) => {
      const v = String(s || '').trim().toLowerCase();
      if (!v) return '';
      if (v === 'approved' || v === 'ok' || v === 'yes' || v === 'oui' || v === 'validee' || v === 'validée' || v === 'approuvee' || v === 'approuvée') {
        return 'APPROVED';
      }
      if (v === 'rejected' || v === 'ko' || v === 'no' || v === 'non' || v === 'rejete' || v === 'rejeté' || v === 'rejetee' || v === 'rejetée' || v === 'refusee' || v === 'refusée') {
        return 'REJECTED';
      }
      if (v === 'pending' || v === 'attente' || v === 'en attente' || v === 'waiting') return 'PENDING';
      return '';
    };

    const effectiveReprogStatus = (it) => {
      const explicit = normStatus(it?.reprogrammationStatus);
      if (explicit) return explicit;
      const hasDate = !!String(it?.reprogrammationDate || '').trim();
      const hasReason = !!String(it?.reprogrammationReason || '').trim();
      if (hasDate) return 'APPROVED';
      if (hasReason) return 'PENDING';
      return '';
    };

    const reprogItems = (Array.isArray(pmItems) ? pmItems : [])
      .filter((it) => {
        if (!it) return false;
        if (!effectiveReprogStatus(it)) return false;
        if (exportDayYmd) {
          const d = it?.reprogrammationDate ? String(it.reprogrammationDate).slice(0, 10) : '';
          return d === exportDayYmd;
        }
        return true;
      })
      .slice()
      .sort((a, b) => {
        const da = String(a?.scheduledWoDate || '').slice(0, 10);
        const db = String(b?.scheduledWoDate || '').slice(0, 10);
        const d = da.localeCompare(db);
        if (d !== 0) return d;
        return String(a?.number || '').localeCompare(String(b?.number || ''));
      });

    const rows = reprogItems.map((it) => ({
      Zone: it.zone || '',
      Region: it.region || '',
      Site: it.siteCode || '',
      'Site Name': it.siteName || '',
      'Maintenance Type': it.maintenanceType || '',
      Number: it.number || '',
      'Assigned to': it.assignedTo || '',
      'Scheduled WO Date': it.scheduledWoDate || '',
      'Statut reprogrammation': effectiveReprogStatus(it) || '',
      Reprogrammation: it.reprogrammationDate || '',
      Raisons: it.reprogrammationReason || '',
      State: it.state || ''
    }));

    const done = await runExport({
      label: 'Export Excel (reprogrammées)…',
      fn: async () => {
        exportXlsx({
          fileBaseName: `PM_REPROG_${pmMonth}_${new Date().toISOString().split('T')[0]}`,
          sheets: [{ name: `REPROG-${pmMonth}`, rows }]
        });
      }
    });
    if (done) alert('✅ Export Excel généré.');
  };

  const handlePmExportItemsExcel = async ({ items, fileBaseName, sheetName }) => {
    if (!canUsePm) return;
    const arr = Array.isArray(items) ? items : [];
    console.log('[PM Export] items count:', arr.length, 'first item:', arr[0]);
    if (arr.length === 0) {
      alert('Aucune donnée à exporter (items vide).');
      return;
    }
    const rows = arr.map((it) => ({
      'Zone': it.zone || '',
      'Region': it.region || '',
      'Site': it.siteCode || '',
      'Site Name': it.siteName || '',
      'Short description': it.shortDescription || '',
      'Maintenance Type': it.maintenanceType || '',
      'Number': it.number || '',
      'Assigned to': it.assignedTo || '',
      'Scheduled WO Date': it.scheduledWoDate || '',
      'Date of closing': it.closedAt || '',
      'State': it.state || '',
      'Statut reprogrammation': (() => {
        const v = String(it?.reprogrammationStatus || '').trim().toLowerCase();
        if (v === 'approved' || v === 'ok' || v === 'oui' || v === 'validee' || v === 'validée') return 'APPROVED';
        if (v === 'rejected' || v === 'ko' || v === 'non' || v === 'rejete' || v === 'rejeté') return 'REJECTED';
        if (v === 'pending' || v === 'attente' || v === 'en attente') return 'PENDING';
        if (it?.reprogrammationDate) return 'APPROVED';
        if (it?.reprogrammationReason) return 'PENDING';
        return '';
      })(),
      'Reprogrammation': it.reprogrammationDate || '',
      'Raisons': it.reprogrammationReason || ''
    }));

    const done = await runExport({
      label: `Export Excel (${sheetName || 'PM'})…`,
      fn: async () => {
        exportXlsx({
          fileBaseName: fileBaseName || `PM_export_${new Date().toISOString().split('T')[0]}`,
          sheets: [{ name: sheetName || 'PM', rows }]
        });
      }
    });
    if (done) alert('✅ Export Excel généré.');
  };

  const handlePmNocImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const ok = window.confirm(
      `Confirmer l'import de l'extraction NOC ?\n\nLe système va mettre à jour les states du mois ${pmMonth}.\nFichier: ${file?.name || ''}`
    );
    if (!ok) {
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    const op = startOperation(`Import NOC — ${pmMonth}…`, file?.name || '');
    setPmBusy(true);
    setPmError('');
    setPmNocProgress(0);
    setPmNocStep('');

    reader.onload = async (event) => {
      try {
        const data = new Uint8Array(event.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(sheet);

        const monthId = pmMonthId || (await ensurePmMonth(pmMonth));
        setPmMonthId(monthId);

        const rows = [];
        for (const row of Array.isArray(jsonData) ? jsonData : []) {
          const number = String(pmGet(row, 'Number') || '').trim();
          if (!number) continue;

          const state = String(pmGet(row, 'State') || '').trim();

          const siteAccessRequest = String(pmGet(row, 'Site Access Request') || '').trim();
          const uniqueSarId = String(pmGet(row, 'Unique SAR ID') || '').trim();
          const effectiveState = (() => {
            const s = String(state || '').trim().toLowerCase();
            if (s !== 'work in progress') return state;

            const hasSar = Boolean(siteAccessRequest);
            const hasUnique = Boolean(uniqueSarId);

            return (hasSar && hasUnique) ? 'Awaiting Closure' : state;
          })();
          const closedAt = pmNormalizeDate(pmGet(row, 'Closed', 'Date of closing'));

          const siteCode = String(pmGet(row, 'Site') || '').trim();
          const shortDescription = String(pmGet(row, 'Short description') || '').trim();
          const scheduledWoDate = pmNormalizeDate(pmGet(row, 'Scheduled WO Date', 'Scheduled Wo Date'));
          const assignedTo = String(pmGet(row, 'Assigned to', 'Assigned To') || '').trim();

          rows.push({ number, state: effectiveState, closedAt, siteCode, shortDescription, scheduledWoDate, assignedTo });
        }

        const CHUNK_SIZE = 500;
        const total = rows.length;

        const importId = (() => {
          try {
            return crypto.randomUUID();
          } catch (e) {
            return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
          }
        })();

        let aggUpdated = 0;
        let aggMissing = 0;
        let aggCreatedMissing = 0;
        let aggMissingNotCreated = 0;
        let lastRes = null;

        setPmNocProgress(20);
        setPmNocStep('Import NOC… 0%');

        for (let i = 0; i < total; i += CHUNK_SIZE) {
          const chunk = rows.slice(i, i + CHUNK_SIZE);
          const sent = Math.min(total, i + chunk.length);
          const pct = total > 0 ? Math.round((sent / total) * 100) : 100;

          setPmNocProgress(Math.min(79, 20 + Math.round((pct * 59) / 100)));
          setPmNocStep(`Import NOC… ${pct}%`);
          op.progress(pct, `Envoi des lignes… ${sent}/${total}`);

          // eslint-disable-next-line no-await-in-loop
          const res = await apiFetchJson(`/api/pm/months/${monthId}/noc-import`, {
            method: 'POST',
            body: JSON.stringify({
              filename: file?.name || null,
              importId,
              isFirst: i === 0,
              isLast: sent >= total,
              totalRows: total,
              rows: chunk
            })
          });

          lastRes = res;
          aggUpdated += Number(res?.updated || 0);
          aggMissing += Number(res?.missing || 0);
          aggCreatedMissing += Number(res?.createdMissing || 0);
          aggMissingNotCreated += Number(res?.missingNotCreated || 0);
        }

        setPmNocProgress(80);
        setPmNocStep('Rafraîchissement…');

        await loadPmItems(monthId);
        await loadPmImports(monthId);
        await loadPmDashboard(monthId);
        await refreshPmRetiredSites(monthId, pmMonth);

        setPmNocProgress(100);
        setPmNocStep('Terminé');

        setTimeout(() => {
          setPmNocProgress(0);
          setPmNocStep('');
        }, 0);

        const autoAdded = Number(aggCreatedMissing || 0);
        const notFound = Number(aggMissingNotCreated || 0);
        const msg =
          autoAdded > 0 || notFound > 0
            ? `✅ Import NOC terminé. Mis à jour: ${aggUpdated} • Ajoutés auto (NOC): ${autoAdded} • Introuvables: ${notFound}`
            : `✅ Import NOC terminé. Mis à jour: ${aggUpdated}`;
        setPmNotice(msg);

        op.done(`Mis à jour: ${aggUpdated} • Ajoutés auto: ${autoAdded} • Introuvables: ${notFound}`);
        if (autoAdded > 0 || notFound > 0) {
          alert(
            `✅ Import NOC terminé.\n\nMis à jour: ${aggUpdated}\nAjoutés auto (NOC): ${autoAdded}\nIntrouvables: ${notFound}`
          );
        } else {
          alert(`✅ Import NOC terminé. Mis à jour: ${aggUpdated}`);
        }
      } catch (err) {
        op.dismiss();
        setPmNocProgress((p) => (Number(p || 0) > 0 ? p : 1));
        setPmNocStep('Erreur import NOC');
        setPmError(err?.message || "Erreur lors de l'import NOC.");
      } finally {
        setPmBusy(false);
      }
    };

    setPmNocProgress(10);
    setPmNocStep('Lecture du fichier…');
    reader.readAsArrayBuffer(file);
    e.target.value = '';
  };

  const handlePmReset = async (mode) => {
    if (!isAdmin) return;
    if (!pmMonthId) {
      setPmError('Veuillez sélectionner un mois PM.');
      return;
    }

    const isAll = String(mode) === 'all';
    const ok = window.confirm(
      isAll
        ? `Confirmer le reset COMPLET du mois ${pmMonth} ?\n\nCela supprime: planning + imports + lignes NOC.`
        : `Confirmer la suppression des imports du mois ${pmMonth} ?\n\nCela supprime: historique imports + lignes NOC (le planning reste).`
    );
    if (!ok) return;

    try {
      setPmResetBusy(true);
      setPmError('');
      setPmNotice('');

      const res = await runOp(
        isAll ? `Reset complet du mois PM ${pmMonth}…` : `Suppression des imports PM ${pmMonth}…`,
        async () => apiFetchJson(`/api/pm/months/${pmMonthId}/reset`, {
          method: 'POST',
          body: JSON.stringify({ mode: isAll ? 'all' : 'imports' })
        })
      );

      await loadPmItems(pmMonthId);
      await loadPmImports(pmMonthId);
      await loadPmDashboard(pmMonthId);

      const d = res?.deleted || {};
      const msg = isAll
        ? `✅ Reset mois terminé. Items supprimés: ${d.items || 0} • Imports: ${d.imports || 0} • Lignes NOC: ${d.nocRows || 0}`
        : `✅ Imports supprimés. Imports: ${d.imports || 0} • Lignes NOC: ${d.nocRows || 0}`;
      setPmNotice(msg);
    } catch (e) {
      setPmError(e?.message || 'Erreur lors du reset PM.');
    } finally {
      setPmResetBusy(false);
    }
  };

  const pingPresence = async (activity) => {
    if (DISABLE_PRESENCE_FEATURE) return;

    const now = Date.now();
    if (now - (presenceLastPingAtRef.current || 0) < 60 * 1000) return; // 60s
    presenceLastPingAtRef.current = now;
    
    await apiFetchJson('/api/presence/ping', {
      method: 'POST',
      body: JSON.stringify({ tabId, activity: String(activity || '') })
    });
  };

  const handleAddSite = async () => {
    if (!formData.nameSite || !formData.idSite || !formData.technician || !formData.generateur || !formData.capacite || !formData.kitVidange || !formData.nh1DV || !formData.dateDV || !formData.nh2A || !formData.dateA) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    const nh1 = parseInt(formData.nh1DV);
    const nh2 = parseInt(formData.nh2A);
    const regime = calculateRegime(nh1, nh2, formData.dateDV, formData.dateA);
    const nhEstimated = calculateEstimatedNH(nh2, formData.dateA, regime);
    const diffNHs = calculateDiffNHs(nh1, nh2);
    const diffEstimated = calculateDiffNHs(nh1, nhEstimated);
    const epvDates = calculateEPVDates(regime, formData.dateA, nh1, nhEstimated, 250);

    const newSite = {
      nameSite: formData.nameSite,
      idSite: formData.idSite,
      technician: formData.technician,
      generateur: formData.generateur,
      capacite: formData.capacite,
      kitVidange: formData.kitVidange,
      regime,
      nh1DV: nh1,
      dateDV: formData.dateDV,
      nh2A: nh2,
      dateA: formData.dateA,
      nhEstimated,
      diffNHs,
      diffEstimated,
      seuil: 250,
      retired: formData.retired,
      ...epvDates
    };

    try {
      const ok = window.confirm(`Confirmer l'ajout du site "${newSite.nameSite}" (ID: ${newSite.idSite}) ?`);
      if (!ok) return;
      await runOp(`Ajout du site "${newSite.nameSite}"…`, async () => {
        await apiFetchJson('/api/sites', {
          method: 'POST',
          body: JSON.stringify(newSite)
        });
        await loadData();
      });
      setFormData({ nameSite: '', idSite: '', technician: '', generateur: '', capacite: '', kitVidange: '', nh1DV: '', dateDV: '', nh2A: '', dateA: '', retired: false });
      setShowAddForm(false);
      alert('✅ Site ajouté avec succès.');
    } catch (e) {
      alert(e?.message || 'Erreur serveur.');
    }
  };

  const handleUpdateSite = async () => {
    if (!formData.nh2A || !formData.dateA) {
      alert('Veuillez remplir NH2 A et Date A');
      return;
    }

    try {
      const site = selectedSite;
      const ok = window.confirm(
        `Confirmer la mise à jour du site "${site?.nameSite || ''}" (ID: ${site?.idSite || ''}) ?`
      );
      if (!ok) return;
      const nh2 = parseInt(formData.nh2A);

      await runOp(`Mise à jour NH — ${site?.nameSite || site?.idSite || ''}…`, async () => {
        await apiFetchJson(`/api/sites/${site.id}/nh`, {
          method: 'POST',
          body: JSON.stringify({
            readingDate: formData.dateA,
            nhValue: nh2
          })
        });

        await loadData();
        await loadInterventions();
      });

      alert('✅ NH mis à jour.');

      setShowUpdateForm(false);
      setSelectedSite(null);
      setFormData({ nameSite: '', idSite: '', technician: '', generateur: '', capacite: '', kitVidange: '', nh1DV: '', dateDV: '', nh2A: '', dateA: '', retired: false });
    } catch (e) {
      if (e?.data?.quarantined) {
        await loadNhQuarantineCount();
        alert(`⚠️ ${e.message}\n\nLa valeur a été mise en quarantaine.`);
        setQuarantineOpen(true);
      } else {
        alert(e?.message || 'Erreur serveur.');
      }
    }
  };

  const handleEditSite = async () => {
    if (!formData.nameSite || !formData.idSite || !formData.technician || !formData.generateur || !formData.capacite || !formData.kitVidange || !formData.nh1DV || !formData.dateDV || !formData.nh2A || !formData.dateA) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    try {
      const site = selectedSite;
      const ok = window.confirm(
        `Confirmer la modification du site "${site?.nameSite || ''}" (ID: ${site?.idSite || ''}) ?`
      );
      if (!ok) return;
      const nh1 = parseInt(formData.nh1DV);
      const nh2 = parseInt(formData.nh2A);
      const regime = calculateRegime(nh1, nh2, formData.dateDV, formData.dateA);
      const nhEstimated = calculateEstimatedNH(nh2, formData.dateA, regime);
      const diffNHs = calculateDiffNHs(nh1, nh2);
      const diffEstimated = calculateDiffNHs(nh1, nhEstimated);

      const data = await runOp(`Modification du site "${site?.nameSite || ''}"…`, async () => {
        const res = await apiFetchJson(`/api/sites/${site.id}`, {
          method: 'PATCH',
          body: JSON.stringify({
            nameSite: formData.nameSite,
            idSite: formData.idSite,
            technician: formData.technician,
            generateur: formData.generateur,
            capacite: formData.capacite,
            kitVidange: formData.kitVidange,
            ...(canManagerVidangeActions ? { nh1DV: nh1, dateDV: formData.dateDV } : {}),
            nh2A: nh2,
            dateA: formData.dateA,
            regime,
            nhEstimated,
            diffNHs,
            diffEstimated,
            retired: formData.retired
          })
        });
        await loadData();
        return res;
      });

      if (data?.site?.id) {
        setSites(sites.map((s) => (String(s.id) === String(data.site.id) ? data.site : s)));
      }

      setShowEditForm(false);
      setSelectedSite(null);
      setFormData({ nameSite: '', idSite: '', technician: '', generateur: '', capacite: '', kitVidange: '', nh1DV: '', dateDV: '', nh2A: '', dateA: '', retired: false });
      alert('✅ Site modifié.');

      const pendingSite = pendingFicheSite;
      if (pendingSite) {
        setPendingFicheSite(null);
        const updated = data?.site || (sites.find((s) => String(s.id) === String(pendingSite.id)));
        const siteForFiche = updated || pendingSite;
        setTimeout(() => {
          if (isSuperAdmin) {
            handleOpenSuperAdminFicheChoice(siteForFiche);
          } else {
            handleGenerateFiche(siteForFiche);
          }
        }, 100);
      }
    } catch (e) {
      alert(e?.message || 'Erreur serveur.');
    }
  };

  const handleDeleteSite = async () => {
    try {
      await runOp(`Suppression du site "${siteToDelete?.nameSite || siteToDelete?.idSite || ''}"…`, async () => {
        await apiFetchJson(`/api/sites/${siteToDelete.id}`, { method: 'DELETE' });
      });

      const updatedSites = sites.filter(site => String(site.id) !== String(siteToDelete.id));
      setSites(updatedSites);
      setShowDeleteConfirm(false);
      setSiteToDelete(null);
      alert('✅ Site supprimé.');
    } catch (e) {
      alert(e?.message || 'Erreur serveur.');
    }
  };

  const handleResetData = async (opts = {}) => {
    try {
      const includePm = Boolean(opts?.includePm);
      const ok = window.confirm(
        includePm
          ? 'Confirmer la réinitialisation complète (Vidanges + PM) ? Cette action est irréversible.'
          : 'Confirmer la réinitialisation Vidanges ? (PM conservé) Cette action est irréversible.'
      );
      if (!ok) return;
      if (authUser?.role === 'admin') {
        try {
          await runOp('Réinitialisation des données…', async () => {
            await apiFetchJson('/api/admin/reset', { method: 'POST', body: JSON.stringify({ includePm }) });
          }, includePm ? 'Vidanges + PM' : 'Vidanges uniquement');
        } catch (e) {
          // ignore
        }
      }

      try {
        localStorage.removeItem(APP_VERSION_STORAGE_KEY);
      } catch {
        // ignore
      }

      setSites([]);
      setFicheHistory([]);
      setKpiFiches([]);
      setInterventions([]);
      setTicketNumber(1201);
      setFilterTechnician('all');
      setSelectedSite(null);
      setSiteToDelete(null);

      if (includePm) {
        setPmMonths([]);
        setPmItems([]);
        setPmImports([]);
        setPmDashboard(null);
        setPmMonthId('');
      }

      setShowResetConfirm(false);
      setShowDeleteConfirm(false);
      setShowCalendar(false);
      setShowHistory(false);
      setShowFicheModal(false);
      setShowBannerUpload(false);
      setShowPm(false);
      setBannerImage('');
      setSiteForFiche(null);
      setFicheContext(null);
      setSelectedDate(null);
      setSelectedDayEvents([]);
      setShowDayDetailsModal(false);
      setIsBatchFiche(false);
      setBatchFicheSites([]);
      setBatchFicheIndex(0);

      if (includePm) {
        alert('✅ Réinitialisation complète terminée (Vidanges + PM).');
      } else {
        alert('✅ Réinitialisation Vidanges terminée (PM conservé).');
      }

      try {
        await loadData();
        await loadFicheHistory();
        if (authUser?.role === 'admin' || authUser?.role === 'manager') {
          await loadTicketNumber();
        }
      } catch {
        // ignore
      }
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      setSites([]);
      setFicheHistory([]);
      setKpiFiches([]);
      setTicketNumber(1201);
      setShowResetConfirm(false);
      alert('✅ Données réinitialisées avec succès !');
    }
  };

  const handleBannerUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setBannerImage(event.target.result);
      setShowBannerUpload(false);

      setHideProcessButtonsOverride(false);

      setFinalizeBusy(false);

      setShowFicheModal(true);
    };
    reader.readAsDataURL(file);
  };

  const normTechName = (v) =>
    String(v || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, ' ');

  const ensureInterventionForFiche = async ({ site, plannedDateRaw, epvType }) => {
    const siteId = String(site?.id || '').trim();
    const t = String(epvType || '').trim();
    const raw = String(plannedDateRaw || '').slice(0, 10);

      if (!siteId || !t || !raw) return null;

      // Appliquer le même shift "jours ouvrés" que l'affichage / interventions
      let plannedDate = raw;
      try {
        const shifted = typeof ymdShiftForWorkdays === 'function' ? ymdShiftForWorkdays(raw) : '';
        if (shifted && /^\d{4}-\d{2}-\d{2}$/.test(String(shifted))) plannedDate = String(shifted).slice(0, 10);
      } catch {
        // ignore
      }

      const findExisting = (src) => {
        const arr = Array.isArray(src) ? src : [];
        return (
          arr.find((it) => {
            if (!it) return false;
            if (String(it.siteId || '') !== siteId) return false;
            if (String(it.plannedDate || '').slice(0, 10) !== plannedDate) return false;
            if (String(it.epvType || '').trim() !== t) return false;
            if (isClosedInterventionStatus(it?.status)) return false;
            return true;
          }) || null
        );
      };

      // 1) tentative locale
      const existingLocal = findExisting(interventions);
      if (existingLocal?.id) return String(existingLocal.id);

      // 2) création idempotente + visible technicien => status sent + technician_user_id
      const techName = String(site?.technician || '').trim();
      if (!techName) {
        alert("Ce site n'a pas de technicien renseigné. Impossible de créer automatiquement l'intervention.");
        return null;
      }

      // IMPORTANT: adapter ici si ton objet user s'appelle technician_name (snake_case)
      const candidates = (Array.isArray(users) ? users : [])
        .filter((u) => u && String(u.role || '') === 'technician' && !(u.disabledAt || u.disabled_at));

      const techKey = normTechName(techName);

      let techUser =
        candidates.find((u) => normTechName(u.technicianName ?? u.technician_name) === techKey) || null;

      if (!techUser) {
        const contains = candidates.filter((u) => {
          const a = normTechName(u.technicianName ?? u.technician_name);
          return a && (a.includes(techKey) || techKey.includes(a));
        });
        if (contains.length === 1) techUser = contains[0];
      }

      const technicianUserId = techUser?.id ? String(techUser.id) : null;
      // IMPORTANT: ne pas bloquer ici.
      // Si null, le backend tentera de résoudre technician_user_id via users.technician_name (+ zone).

      // API: demander sent pour apparition immédiate dans "Mes interventions"
      const res = await apiFetchJson('/api/interventions', {
        method: 'POST',
        body: JSON.stringify({
          siteId,
          plannedDate,
          epvType: t,
          technicianName: techName,
          technicianUserId,
          status: 'sent'
        })
      });

      const createdId = res?.intervention?.id ? String(res.intervention.id) : null;
      const returnedTechUserId = res?.intervention?.technicianUserId || res?.intervention?.technician_user_id || null;
      if (!returnedTechUserId) {
        alert(
          `⚠️ Intervention créée mais sans technician_user_id (technicien non résolu côté serveur).\n` +
          `Le technicien risque de ne pas la voir dans "Mes interventions".\n` +
          `Technicien (site): "${techName}" | Zone site: "${String(site?.zone || '')}".`
        );
      }
      if (createdId) {
        try {
          await loadInterventions();
        } catch {
          // ignore
        }
        return createdId;
      }

      // 3) dernier recours: reload et recherche
      try {
        await loadInterventions();
        const existingReload = findExisting(interventions);
        if (existingReload?.id) return String(existingReload.id);
      } catch {
        // ignore
      }

      return null;
    };
  
  const loadTicketLabelPreview = async (site) => {
    try {
      const z = String(site?.zone || '').trim();
      if (!isManager) {
        setTicketLabel('');
        return;
      }
      if (String(z).toUpperCase() !== 'PNR/KOUILOU') {
        setTicketLabel('');
        return;
      }
      const data = await apiFetchJson(`/api/meta/ticket-number?zone=${encodeURIComponent(z)}`, { method: 'GET' });
      const label = String(data?.nextTicket || '').trim();
      setTicketLabel(label);
    } catch {
      setTicketLabel('');
    }
  };

  const checkFicheAccess = (site) => {
    const updatedSite = getUpdatedSite(site);
    const nh1DV = Number(updatedSite?.nh1DV);
    const nh2A = Number(updatedSite?.nh2A);
    const diffNHs = Number.isFinite(nh2A) && Number.isFinite(nh1DV) ? nh2A - nh1DV : null;
    const diffEstimated = updatedSite?.diffEstimated;
    const effectiveDiff = Number.isFinite(diffEstimated) ? diffEstimated : diffNHs;
    const dateDV = String(updatedSite?.dateDV || '').slice(0, 10);

    if (Number.isFinite(effectiveDiff) && effectiveDiff >= 190) {
      return true;
    }

    if (dateDV && /^\d{4}-\d{2}-\d{2}$/.test(dateDV)) {
      const dvDate = new Date(dateDV + 'T00:00:00');
      const now = new Date();
      const diffMs = now.getTime() - dvDate.getTime();
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      if (diffDays > 30) {
        return true;
      }
    }

    const isNewGenerator = window.confirm(
      `Le compteur Diff NHs est de ${Number.isFinite(effectiveDiff) ? effectiveDiff : '?'}H (inférieur à 190H) et la dernière vidange ne remonte pas à plus d'un mois.\n\nEst-ce un nouveau générateur ?`
    );
    if (isNewGenerator) {
      setPendingFicheSite(updatedSite);
      setSelectedSite(updatedSite);
      setEditSiteFormMode('full');
      setFormData({
        nameSite: updatedSite.nameSite,
        idSite: updatedSite.idSite,
        technician: updatedSite.technician,
        generateur: updatedSite.generateur,
        capacite: updatedSite.capacite,
        kitVidange: updatedSite.kitVidange,
        nh1DV: updatedSite.nh1DV,
        dateDV: updatedSite.dateDV,
        nh2A: updatedSite.nh2A,
        dateA: updatedSite.dateA,
        retired: updatedSite.retired
      });
      setShowEditForm(true);
      setTimeout(() => {
        siteFormAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 0);
      return false;
    }

    alert('Infos : Nombre d\'heures loin d\'être atteint pour déclencher une fiche d\'intervention.');
    return false;
  };

  const handleGenerateFiche = async (site, opts = {}) => {
    setIsBatchFiche(false);
    setBatchFicheSites([]);
    setBatchFicheIndex(0);
    setSiteForFiche(site);
    setSignatureTypedName('');
    setSignatureDrawnPng('');
    const authZone = String(authUser?.zone || '').trim().toUpperCase();
    const forceWarehouseReturns = Boolean(opts?.forceWarehouseReturns);
    const isCase2NoWarehouse = Boolean(
      forceWarehouseReturns || (isManager && (authZone === 'PNR/KOUILOU' || authZone === 'UPCN') && !zonalWarehousePresent)
    );

    setFicheOpenSource(isCase2NoWarehouse ? 'warehouseReturns' : 'history');
    setWarehouseReturnsOpenMode(isCase2NoWarehouse ? 'control' : 'readonly');
    setFicheFlowMode(isCase2NoWarehouse ? 'warehouseReturns' : 'preSend');
    setHideProcessButtonsOverride(false);
    setShowBannerUpload(false);
    const op = startOperation(`Préparation de la fiche — ${site?.nameSite || ''}…`);
    try {
      const today = new Date().toISOString().split('T')[0];

      const epvDates = { epv1: site?.epv1, epv2: site?.epv2, epv3: site?.epv3 };
      const allPassages = getSitePassages(site, epvDates);
      const nextPending = allPassages.find((c) => !c.done) || null;
      const nextByDate = allPassages.find((c) => c.date >= today) || allPassages[0] || null;
      const chosen = nextPending || nextByDate;

      const plannedDate = chosen?.date ? String(chosen.date).slice(0, 10) : null;
      const epvType = chosen?.type ? String(chosen.type).trim() : null;

      let interventionId = null;
      try {
        interventionId = await ensureInterventionForFiche({ site, plannedDateRaw: plannedDate, epvType });
      } catch {
        interventionId = null;
      }

      let ficheId = null;
      try {
        ficheId = await createFicheDraft({ site, plannedDate, epvType, interventionId });
      } catch {
        ficheId = null;
      }

      setFicheContext({ plannedDate, epvType, interventionId, ficheId });
      await loadTicketLabelPreview(site);
    } catch (e) {
      setFicheContext(null);
    } finally {
      op.dismiss();
    }
    setShowFicheModal(true);
  };

  const handleOpenSuperAdminFicheChoice = async (site) => {
    setSuperAdminFicheChoiceSite(site);
    setSuperAdminFicheChoiceSummary('');
    setSuperAdminFicheChoiceMeta(null);
    setSuperAdminFicheChoiceOpen(true);
    setSuperAdminFicheChoiceBusy(true);

    try {
      // 1) Refresh historique pour être sûr d'avoir les derniers états
      await loadFicheHistory();

      // 2) Déterminer EPV/plannedDate comme handleGenerateFiche
      const today = new Date().toISOString().split('T')[0];
      const epvDates = { epv1: site?.epv1, epv2: site?.epv2, epv3: site?.epv3 };
      const allPassages = getSitePassages(site, epvDates);
      const nextPending = allPassages.find((c) => !c.done) || null;
      const nextByDate = allPassages.find((c) => c.date >= today) || allPassages[0] || null;
      const chosen = nextPending || nextByDate;

      const plannedDate = chosen?.date ? String(chosen.date).slice(0, 10) : '';
      const epvType = chosen?.type ? String(chosen.type).trim() : '';

      const campaignMonth = plannedDate ? String(plannedDate).slice(0, 7) : '';

      // A) nouvelle campagne = dernier mois de fiche du site != campaignMonth
      const siteId = site?.id ? String(site.id) : '';
      const list = Array.isArray(ficheHistory) ? ficheHistory : [];
      const recsSite = list
        .filter(Boolean)
        .filter((f) => String(f.siteId || '').trim() === String(siteId).trim())
        .filter((f) => {
          const st = String(f.status || '').trim().toLowerCase();
          if (st.includes('annul')) return false;
          return true;
        });

      const lastMonth = recsSite
        .map((f) => String((f.plannedDate || f.dateGenerated || '')).slice(0, 7))
        .filter(Boolean)
        .sort()
        .slice(-1)[0] || '';

      const isNewCampaign = Boolean(campaignMonth && campaignMonth !== lastMonth);

      // 3) Résumé (on ne bloque AUCUN choix)
      const summary =
        `Site: ${String(site?.nameSite || '').trim()}\n` +
        `Campagne (mois): ${campaignMonth || '-'} ${isNewCampaign ? '(nouvelle)' : '(en cours)'}\n` +
        `Passage: ${epvType || '-'} • Date prévue: ${plannedDate || '-'}\n` +
        `Consommables: affichage/masquage appliqué automatiquement sur la fiche selon l'historique.`;

      setSuperAdminFicheChoiceSummary(summary);
      setSuperAdminFicheChoiceMeta({ plannedDate, epvType, campaignMonth, isNewCampaign });
    } catch (e) {
      setSuperAdminFicheChoiceSummary(String(e?.message || 'Erreur lors de la vérification.'));
    } finally {
      setSuperAdminFicheChoiceBusy(false);
    }
  };

  const handleOpenFicheFromHistory = async (fiche) => {
    try {
      if (!fiche?.id) return;

      const siteId = String(fiche.siteId || '').trim();
      let resolvedSites = Array.isArray(sites) ? sites : [];
      let site = resolvedSites.find((s) => String(s?.id || '').trim() === siteId) || null;

      if (!site && siteId) {
        try {
          const data = await apiFetchJson('/api/sites', { method: 'GET' });
          const rows = Array.isArray(data?.sites) ? data.sites : [];
          const normYmd = (d) => {
            const s = String(d || '').slice(0, 10);
            return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : '';
          };

          resolvedSites = rows.map((siteRow) => {
            const retiredRaw = siteRow?.retired;
            const retired =
              retiredRaw === true ||
              retiredRaw === 1 ||
              retiredRaw === '1' ||
              String(retiredRaw || '').trim().toLowerCase() === 'true';
            const nhEstimated = calculateEstimatedNH(siteRow.nh2A, siteRow.dateA, siteRow.regime);
            const diffEstimated = calculateDiffNHs(siteRow.nh1DV, nhEstimated);
            const epvDates = calculateEPVDates(siteRow.regime, siteRow.dateA, siteRow.nh1DV, nhEstimated, siteRow?.seuil);
            const epv1 = normYmd(epvDates.epv1) || normYmd(siteRow.epv1);
            const epv2 = normYmd(epvDates.epv2) || normYmd(siteRow.epv2);
            const epv3 = normYmd(epvDates.epv3) || normYmd(siteRow.epv3);
            return {
              ...siteRow,
              retired,
              nhEstimated,
              diffEstimated,
              epv1,
              epv2,
              epv3,
              daysUntilEPV1: getDaysUntil(epvDates.epv1)
            };
          });
          setSites(resolvedSites);
          site = resolvedSites.find((s) => String(s?.id || '').trim() === siteId) || null;
        } catch {
          // ignore fallback failure and preserve original error below
        }
      }

      if (!site) {
        alert('Site introuvable pour cette fiche.');
        return;
      }

      setTicketLabel(String(fiche?.ticketNumber || '').trim());

      setShowHistory(false);

      setIsBatchFiche(false);
      setBatchFicheSites([]);
      setBatchFicheIndex(0);

      setSiteForFiche(site);

      setFicheContext({
        plannedDate: fiche?.plannedDate ? String(fiche.plannedDate).slice(0, 10) : null,
        epvType: fiche?.epvType ? String(fiche.epvType).trim() : null,
        interventionId: fiche?.interventionId ? String(fiche.interventionId) : null,
        ficheId: String(fiche.id)
      });

      setShowBannerUpload(false);

      setHideProcessButtonsOverride(false);
      setFinalizeBusy(false);

      setShowWarehouseReturns(false);

      // Enable warehouse controls for eligible roles from history, with auto-disable for PNR/UPCN managers if a zonal warehouse exists
      const zoneUp = String(authZone || '').trim().toUpperCase();
      if (isSuperAdmin || isManagerBzvPool) {
        setFicheOpenSource('warehouseReturns');
        setWarehouseReturnsOpenMode('control');
        setFicheFlowMode('warehouseReturns');
      } else if (isManager && (zoneUp === 'PNR/KOUILOU' || zoneUp === 'UPCN') && !zonalWarehousePresent) {
        setFicheOpenSource('warehouseReturns');
        setWarehouseReturnsOpenMode('control');
        setFicheFlowMode('warehouseReturns');
      }

      setShowFicheModal(true);
    } catch (e) {
      alert(e?.message || "Erreur lors de l'ouverture de la fiche.");
    }
  };

  const handleOpenFicheFromWarehouseReturnsReadonly = async (fiche) => {
      setFicheOpenSource('warehouseReturns');
      setWarehouseReturnsOpenMode('readonly');
      setShowWarehouseReturns(false);
      setFicheFlowMode('warehouseReturns');
      setHideProcessButtonsOverride(false);
      await handleOpenFicheFromHistory(fiche);
    };

    const handleOpenFicheFromWarehouseReturnsControl = async (fiche) => {
      setFicheOpenSource('warehouseReturns');
      setWarehouseReturnsOpenMode('control');
      setShowWarehouseReturns(false);
      setFicheFlowMode('warehouseReturns');
      setHideProcessButtonsOverride(false);
      await handleOpenFicheFromHistory(fiche);
    };

    const handleOpenFicheFromWarehouseProcess = async (fiche) => {
      setFicheOpenSource('warehouseProcess');
      setFicheFlowMode('');
      setHideProcessButtonsOverride(false);
      setWarehouseReturnsOpenMode(isWarehouseFinalizedFiche(fiche) ? 'readonly' : 'control');
      await handleOpenFicheFromHistory(fiche);
    };

  const startBatchFicheGeneration = async (events) => {
    const uniqueEvents = Array.from(
      new Map((events || []).map((e) => [e.site.id, e])).values()
    );

    uniqueEvents.sort((a, b) => {
      const ta = String(a?.site?.technician || '');
      const tb = String(b?.site?.technician || '');
      const tCmp = ta.localeCompare(tb);
      if (tCmp !== 0) return tCmp;
      const na = String(a?.site?.nameSite || '');
      const nb = String(b?.site?.nameSite || '');
      return na.localeCompare(nb);
    });

    if (uniqueEvents.length === 0) {
      alert('Aucune vidange planifiée ce jour.');
      return;
    }

    setIsBatchFiche(true);
    setBatchFicheSites(uniqueEvents);
    setBatchFicheIndex(0);
    setSiteForFiche(uniqueEvents[0].site);
    const op = startOperation('Préparation des fiches…', `${uniqueEvents.length} site(s) à traiter`);
    const plannedDate = uniqueEvents[0]?.date ? String(uniqueEvents[0].date).slice(0, 10) : null;
    const epvType = uniqueEvents[0]?.type ? String(uniqueEvents[0].type).trim() : null;

    let interventionId = null;
    try {
      interventionId = await ensureInterventionForFiche({
        site: uniqueEvents[0].site,
        plannedDateRaw: plannedDate,
        epvType
      });
    } catch {
      interventionId = null;
    }

    setSignatureTypedName('');
    setSignatureDrawnPng('');
    setShowDayDetailsModal(false);
    const authZone = String(authUser?.zone || '').trim().toUpperCase();
    const isCase2NoWarehouse = Boolean(
      isManager && (authZone === 'PNR/KOUILOU' || authZone === 'UPCN') && !zonalWarehousePresent
    );

    setFicheOpenSource(isCase2NoWarehouse ? 'warehouseReturns' : 'history');
    setWarehouseReturnsOpenMode(isCase2NoWarehouse ? 'control' : 'readonly');
    setFicheFlowMode(isCase2NoWarehouse ? 'warehouseReturns' : 'preSend');
    setHideProcessButtonsOverride(false);
    setShowBannerUpload(false);
    setShowFicheModal(true);

    let ficheId = null;
    try {
      ficheId = await createFicheDraft({ site: uniqueEvents[0].site, plannedDate, epvType, interventionId });
    } catch {
      ficheId = null;
    }
    op.dismiss();
    setFicheContext({ plannedDate, epvType, interventionId, ficheId });
  };


  const handleFinalizeWarehouseReturn = async ({ ficheId }) => {
    if (!ficheId) return;

    try {
      setFinalizeBusy(true);

      // 1) Masquer les boutons process pendant aperçu + impression
      setHideProcessButtonsOverride(true);

      // 2) Imprimer (ça va aussi finaliser côté API via persistFicheHistory -> mode finalize)
      // on laisse le flux existant valider la signature (elle sera auto-fetch si dispo)
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

      try {
        if (!String(bannerImage || '').trim()) {
          const res = await fetch(`/banniere.png?v=${Date.now()}`, { cache: 'no-store' });
          if (res.ok) {
            const blob = await res.blob();
            const reader = new FileReader();
            const dataUrl = await new Promise((resolve) => {
              reader.onloadend = () => resolve(String(reader.result || ''));
              reader.readAsDataURL(blob);
            });
            if (String(dataUrl).startsWith('data:image/')) {
              setBannerImage(dataUrl);
              await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
            }
          }
        }
      } catch {
        // ignore
      }

      const afterPrint = () => {
        window.removeEventListener('afterprint', afterPrint);
        setHideProcessButtonsOverride(false);
        setFinalizeBusy(false);

        // Option UX: fermer la fiche après finalisation
        closeFicheModal();
      };

      window.addEventListener('afterprint', afterPrint);

      window.setTimeout(() => {
        try { afterPrint(); } catch {}
      }, 15000);

      handlePrintFiche(isWarehouse ? 'warehouse-finalize' : 'finalize');
    } catch (e) {
      setHideProcessButtonsOverride(false);
      setFinalizeBusy(false);
      alert(e?.message || 'Erreur lors de la finalisation.');
    }
  };

  const handleWarehouseReopen = async ({ ficheId }) => {
    if (!ficheId) return;

    await apiFetchJson(`/api/fiche-history/${encodeURIComponent(String(ficheId))}`, {
      method: 'PATCH',
      body: JSON.stringify({ mode: 'warehouse-reopen' })
    });

    await loadFicheHistory();
    setWarehouseReturnsOpenMode('control');
  };

  const handleCancelFiche = async ({ ficheId }) => {
    if (!ficheId) return;
    const ok = window.confirm(
      'Confirmer l\'annulation de cette fiche ?\n\nLa fiche passera en statut "Annulée" et l\'intervention liée sera annulée.'
    );
    if (!ok) return;

    try {
      await apiFetchJson(`/api/fiche-history/${encodeURIComponent(String(ficheId))}`, {
        method: 'PATCH',
        body: JSON.stringify({ mode: 'cancel' })
      });
      await loadFicheHistory();
      await loadInterventions();
      bumpInterventionsUiRev();
      closeFicheModal();
      alert('Fiche annulée.');
    } catch (e) {
      alert(e?.message || 'Erreur lors de l\'annulation.');
    }
  };

  const handleReprintFiche = () => {
    window.print();
  };

  const handlePrintFiche = (persistMode = 'finalize') => {
    (async () => {
      let usedTicketNumber = ticketNumber;
      let issuedTicket = null;

      const hasResponsibleSignature = (value) => {
        const v = String(value || '').trim();
        if (!v) return false;
        if (v.startsWith('data:image/')) return true;
        if (v.startsWith('blob:')) return true;
        if (v.startsWith('http://') || v.startsWith('https://')) return true;
        if (v.startsWith('/')) return true;
        return false;
      };

      if (!hasResponsibleSignature(signatureDrawnPng)) {
        alert('Signature responsable obligatoire.');
        return;
      }

      if (isAdmin || isManager) {
        try {
          const z = String(siteForFiche?.zone || '').trim();
          const data = await apiFetchJson('/api/meta/ticket-number/next', { method: 'POST', body: JSON.stringify({ zone: z }) });
          if (Number.isFinite(Number(data?.ticketNumber))) {
            usedTicketNumber = Number(data.ticketNumber);
            setTicketNumber(usedTicketNumber);
            await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          }
          if (String(z || '').trim().toUpperCase() === 'PNR/KOUILOU' && isManager && typeof data?.ticket === 'string' && data.ticket.trim()) {
            issuedTicket = String(data.ticket).trim();
          }
          setTicketLabel(issuedTicket || '');
        } catch (e) {
          // fallback: keep local state
        }
      }

      const ticketNumberFull = (persistMode === 'warehouse-finalize' && ticketLabel)
        ? ticketLabel
        : (issuedTicket || buildTicketNumberForFiche(usedTicketNumber));
      try {
        await persistFicheHistory(ticketNumberFull, persistMode);
      } catch (e) {
        const msg = String(e?.message || 'Erreur serveur.');
        if (msg.toLowerCase().includes('dja sortie') || msg.toLowerCase().includes('deja sortie')) {
          alert('Fiche dja sortie pour ce ticket.');
          return;
        }
        alert(msg);
        return;
      }

      await new Promise((r) => setTimeout(r, 50));
      window.print();

      try {
        await loadFicheHistory();
      } catch {
        // ignore
      }

      if (isAdmin) {
        try {
          await loadTicketNumber();
        } catch (e) {
          // ignore
        }
      }

      if (isBatchFiche) {
        const nextIndex = batchFicheIndex + 1;
        if (nextIndex < batchFicheSites.length) {
          setBatchFicheIndex(nextIndex);
          setSiteForFiche(batchFicheSites[nextIndex].site);
          const plannedDate = batchFicheSites[nextIndex]?.date ? String(batchFicheSites[nextIndex].date).slice(0, 10) : null;
          const epvType = batchFicheSites[nextIndex]?.type ? String(batchFicheSites[nextIndex].type).trim() : null;

          let interventionId = null;
          try {
            interventionId = await ensureInterventionForFiche({
              site: batchFicheSites[nextIndex].site,
              plannedDateRaw: plannedDate,
              epvType
            });
          } catch {
            interventionId = null;
          }

          let ficheId = null;
          try {
            ficheId = await createFicheDraft({ site: batchFicheSites[nextIndex].site, plannedDate, epvType, interventionId });
          } catch {
            ficheId = null;
          }

          setFicheContext({ plannedDate, epvType, interventionId, ficheId });
          setSignatureTypedName('');
          setSignatureDrawnPng('');
          setTicketLabel('');

        } else {
          closeFicheModal();
        }
      }
    })();
  };

  const handleSaveFichePdf = async (persistMode = 'finalize') => {
    const el = document.getElementById('fiche-print');
    if (!el) {
      alert("Zone d'impression introuvable.");
      return;
    }

    try {
      let usedTicketNumber = ticketNumber;
      let issuedTicket = null;

      const hasResponsibleSignature = (value) => {
        const v = String(value || '').trim();
        if (!v) return false;
        if (v.startsWith('data:image/')) return true;
        if (v.startsWith('blob:')) return true;
        if (v.startsWith('http://') || v.startsWith('https://')) return true;
        if (v.startsWith('/')) return true;
        return false;
      };

      if (!hasResponsibleSignature(signatureDrawnPng)) {
        alert('Signature responsable obligatoire.');
        return;
      }

      if (isAdmin || isManager) {
        try {
          const z = String(siteForFiche?.zone || '').trim();
          const data = await apiFetchJson('/api/meta/ticket-number/next', { method: 'POST', body: JSON.stringify({ zone: z }) });
          if (Number.isFinite(Number(data?.ticketNumber))) {
            usedTicketNumber = Number(data.ticketNumber);
            setTicketNumber(usedTicketNumber);
            await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          }
          if (String(z || '').trim().toUpperCase() === 'PNR/KOUILOU' && isManager && typeof data?.ticket === 'string' && data.ticket.trim()) {
            issuedTicket = String(data.ticket).trim();
          }
          setTicketLabel(issuedTicket || '');
        } catch {
          // ignore
        }
      }

      const fileBase = `Fiche_${String(siteForFiche?.nameSite || 'Site').replace(/[^a-z0-9_-]+/gi, '_')}_${new Date().toISOString().slice(0, 10)}`;

      const ticketNumberFull = (persistMode === 'warehouse-finalize' && ticketLabel)
        ? ticketLabel
        : (issuedTicket || buildTicketNumberForFiche(usedTicketNumber));
      try {
        await persistFicheHistory(ticketNumberFull, persistMode);
      } catch (e) {
        const msg = String(e?.message || 'Erreur serveur.');
        if (msg.toLowerCase().includes('déjà sortie') || msg.toLowerCase().includes('deja sortie')) {
          alert('Fiche déjà sortie pour ce ticket.');
          return;
        }
        alert(msg);
        return;
      }

      await new Promise((r) => setTimeout(r, 80));

      const canvas = await html2canvas(el, {
        scale: 2,
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#ffffff',
        scrollX: 0,
        scrollY: 0,
        windowWidth: Math.max(1, Number(el.scrollWidth || el.clientWidth || 0)),
        windowHeight: Math.max(1, Number(el.scrollHeight || el.clientHeight || 0))
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });

      const pageW = 210;
      const pageH = 297;
      let imgW = pageW;
      let imgH = (canvas.height * imgW) / canvas.width;
      if (imgH > pageH) {
        const s = pageH / imgH;
        imgW *= s;
        imgH *= s;
      }
      const x = (pageW - imgW) / 2;
      const y = (pageH - imgH) / 2;
      pdf.addImage(imgData, 'PNG', x, y, imgW, imgH, undefined, 'FAST');

      pdf.save(`${fileBase}.pdf`);

      try {
        await loadFicheHistory();
      } catch {
        // ignore
      }

      if (isAdmin) {
        try {
          await loadTicketNumber();
        } catch {
          // ignore
        }
      }

      if (isBatchFiche) {
        const nextIndex = batchFicheIndex + 1;
        if (nextIndex < batchFicheSites.length) {
          setBatchFicheIndex(nextIndex);
          setSiteForFiche(batchFicheSites[nextIndex].site);
          const plannedDate = batchFicheSites[nextIndex]?.date ? String(batchFicheSites[nextIndex].date).slice(0, 10) : null;
          const epvType = batchFicheSites[nextIndex]?.type ? String(batchFicheSites[nextIndex].type).trim() : null;

          let interventionId = null;
          try {
            interventionId = await ensureInterventionForFiche({
              site: batchFicheSites[nextIndex].site,
              plannedDateRaw: plannedDate,
              epvType
            });
          } catch {
            interventionId = null;
          }

          let ficheId = null;
          try {
            ficheId = await createFicheDraft({ site: batchFicheSites[nextIndex].site, plannedDate, epvType, interventionId });
          } catch {
            ficheId = null;
          }

          setFicheContext({ plannedDate, epvType, interventionId, ficheId });
          setSignatureTypedName('');
          setSignatureDrawnPng('');
          setTicketLabel('');

        } else {
          closeFicheModal();
        }
      }
    } catch (e) {
      alert(e?.message || 'Erreur lors de la génération du PDF.');
    }
  };

  const buildTicketNumberForFiche = (usedTicketNumber) => {
    const z = String(siteForFiche?.zone || '').trim().toUpperCase();
    const prefix = z === 'UPCN' ? 'N' : z === 'PNR/KOUILOU' ? 'P' : 'T';
    return `${prefix}${String(usedTicketNumber).padStart(5, '0')}`;
  };

  const createFicheDraft = async ({ site, plannedDate, epvType, interventionId }) => {
    const data = await apiFetchJson('/api/fiche-history', {
      method: 'POST',
      body: JSON.stringify({
        mode: 'draft',
        ticketNumber: null,
        siteId: site?.id ? String(site.id) : '',
        siteName: String(site?.nameSite || '').trim(),
        technician: String(site?.technician || '').trim(),
        plannedDate: plannedDate ? String(plannedDate).slice(0, 10) : null,
        epvType: epvType ? String(epvType).trim() : null,
        interventionId: interventionId ? String(interventionId) : null,
        signatureTypedName: '',
        signatureDrawnPng: ''
      })
    });

    return data?.fiche?.id ? String(data.fiche.id) : null;
  };

  const handleSaveWarehouseCheck = async ({ ficheId, warehouseAirFilterOk, warehouseCoolant5lOk, warehouseVentilationBeltOk }) => {
    if (!ficheId) return;

    const prevFiche = Array.isArray(ficheHistory)
      ? ficheHistory.find((f) => String(f?.id || '') === String(ficheId))
      : null;

    await runOp('Enregistrement du contrôle magasin…', async () => {
      await apiFetchJson(`/api/fiche-history/${encodeURIComponent(String(ficheId))}`, {
        method: 'PATCH',
        body: JSON.stringify({
          mode: 'warehouse-check',
          warehouseAirFilterOk,
          warehouseCoolant5lOk,
          warehouseVentilationBeltOk
        })
      });
    });

    const siteId = String(prevFiche?.siteId || activeFiche?.siteId || '').trim();
    const siteName = String(prevFiche?.siteName || activeFiche?.siteName || '').trim();
    const site = sites.find((s) => String(s?.id || '') === siteId);
    const siteZone = String(site?.zone || 'BZV/POOL').trim().toUpperCase();
    const siteGenerateur = String(site?.generateur || '').trim();

    const resolveGeneratorType = (genText) => {
      const g = String(genText || '').toUpperCase().trim();
      if (!g) return null;
      if (g.includes('GENERATOR-LOGIC') || g.includes('GENERATOR LOGIC')) return 'generator_logic_perkins';
      if (g.includes('JUBAILI') || g.includes('BROSS')) return 'jubaili_bross_30';
      if (g.includes('SDMO')) return 'sdmo_t22';
      if (g.includes('PI 20') || g === 'PI') return 'pi_20';
      if (g.includes('ELCOS') && g.includes('YANMAR')) return 'elcos_yanmar';
      if (g.includes('ELCOS')) return 'elcos_perkins';
      return null;
    };

    const siteGenType = resolveGeneratorType(siteGenerateur);

    const tryStockExit = async (itemType, prevVal, newVal) => {
      if (newVal !== true || prevVal === true) return;
      if (!siteId) return;
      try {
        const payload = {
          itemType,
          movementType: 'exit',
          quantity: 1,
          siteId,
          siteName,
          ficheId,
          zone: siteZone
        };
        if ((itemType === 'air_filter' || itemType === 'ventilation_belt') && siteGenType) {
          payload.generatorType = siteGenType;
        }
        await apiFetchJson('/api/stock', {
          method: 'POST',
          body: JSON.stringify(payload)
        });
      } catch { /* ignore stock errors — fiche check already saved */ }
    };

    await Promise.all([
      tryStockExit('air_filter', prevFiche?.warehouseAirFilterOk, warehouseAirFilterOk),
      tryStockExit('coolant_5l', prevFiche?.warehouseCoolant5lOk, warehouseCoolant5lOk),
      tryStockExit('ventilation_belt', prevFiche?.warehouseVentilationBeltOk, warehouseVentilationBeltOk)
    ]);

    await loadFicheHistory();
    if (showStockConsumables) {
      try { await loadStockMovements(); } catch { /* ignore */ }
    }
  };

  const handleSubmitWarehouseCheck = async ({ ficheId, warehouseAirFilterOk, warehouseCoolant5lOk, warehouseVentilationBeltOk }) => {
    if (!ficheId) return;

    await runOp('Traitement et renvoi de la fiche au manager…', async () => {
      // 1) Re-sauvegarder les cases (au cas où) pour être sûr que le retour contient les bons états
      await apiFetchJson(`/api/fiche-history/${encodeURIComponent(String(ficheId))}`, {
        method: 'PATCH',
        body: JSON.stringify({
          mode: 'warehouse-check',
          warehouseAirFilterOk,
          warehouseCoolant5lOk,
          warehouseVentilationBeltOk
        })
      });

      // 2) Renvoyer au manager (changement de statut -> "Contrôle magasin")
      await apiFetchJson(`/api/fiche-history/${encodeURIComponent(String(ficheId))}`, {
        method: 'PATCH',
        body: JSON.stringify({
          mode: 'warehouse-submit'
        })
      });

      await loadFicheHistory();
    });
    alert('FICHES TRAITEES ET RENVOYEES par le Magasinier');
  };

  const handleSendToWarehouse = async ({ ficheId }) => {
    if (!ficheId) return;

    await runOp('Envoi de la fiche au magasinier…', async () => {
      await apiFetchJson(`/api/fiche-history/${encodeURIComponent(String(ficheId))}`, {
        method: 'PATCH',
        body: JSON.stringify({ mode: 'send-to-warehouse' })
      });

      await loadFicheHistory();
      await loadInterventions();
    });
  };

  const handleTriggerInterventionFromHistory = async (fiche) => {
    let op = null;
    try {
      const siteId = fiche?.siteId ? String(fiche.siteId) : '';
      const plannedDate = fiche?.plannedDate ? String(fiche.plannedDate).slice(0, 10) : '';
      const epvType = fiche?.epvType ? String(fiche.epvType).trim() : '';
      const technicianName = fiche?.technician ? String(fiche.technician).trim() : '';
      const interventionId = fiche?.interventionId ? String(fiche.interventionId).trim() : '';
      const resolvedInterventionId = fiche?.resolvedInterventionId ? String(fiche.resolvedInterventionId).trim() : '';
      const idToSend = interventionId || resolvedInterventionId;

      op = startOperation(
        'Envoi de l\'intervention au technicien…',
        `${fiche?.siteCode || siteId || ''} — ${epvType || ''}${technicianName ? ` → ${technicianName}` : ''}`
      );

      if (idToSend) {
        await apiFetchJson(`/api/interventions/${encodeURIComponent(idToSend)}/send`, {
          method: 'POST'
        });
      } else {
        if (!siteId || !plannedDate || !epvType || !technicianName) {
          op.dismiss();
          alert("Impossible de déclencher: fiche incomplète (siteId / plannedDate / epvType / technicien).");
          return;
        }
        await apiFetchJson('/api/interventions', {
          method: 'POST',
          body: JSON.stringify({
            siteId,
            plannedDate,
            epvType,
            technicianName,
            status: 'sent'
          })
        });
      }

      op.update({ detail: 'Rechargement des interventions…' });
      await loadInterventions();
      await loadFicheHistory();

      op.dismiss();
      alert('✅ Intervention déclenchée et envoyée au technicien.');
    } catch (e) {
      try { op?.dismiss?.(); } catch { /* ignore */ }
      alert(e?.message || "Erreur lors du déclenchement de l'intervention.");
    }
  };

  const handleRevokeSendToWarehouse = async ({ ficheId }) => {
    if (!ficheId) return;

    try {
      setWarehouseRevokeBusyId(String(ficheId));
      await runOp('Révocation de l\'envoi au magasinier…', async () => {
        await apiFetchJson(`/api/fiche-history/${encodeURIComponent(String(ficheId))}`, {
          method: 'PATCH',
          body: JSON.stringify({ mode: 'revoke-send-to-warehouse' })
        });
        await loadFicheHistory();
      });
    } finally {
      setWarehouseRevokeBusyId('');
    }
  };

  const triggerImgDownload = (imgData, filename) => {
    const link = document.createElement('a');
    link.href = imgData;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShareRevokePlanning = async () => {
    const el = document.getElementById('revoke-fiches-grid');
    if (!el) {
      alert('Aucune fiche à capturer.');
      return;
    }

    setShareRevokeBusy(true);
    try {
      await new Promise((r) => setTimeout(r, 150));

      const canvas = await html2canvas(el, {
        scale: 3,
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#ffffff',
        logging: false,
        onclone: (clonedDoc) => {
          const clonedEl = clonedDoc.getElementById('revoke-fiches-grid');
          if (clonedEl) {
            clonedEl.style.padding = '32px';
            clonedEl.style.backgroundColor = '#ffffff';
            clonedEl.style.height = 'auto';
            clonedEl.style.maxHeight = 'none';
            clonedEl.style.overflow = 'visible';
            clonedEl.style.width = '1200px';

            const itemCount = clonedEl.children.length || 0;
            const cols = itemCount === 1 ? '1' : itemCount === 2 ? '2' : '3';
            clonedEl.style.display = 'grid';
            clonedEl.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
            clonedEl.style.gap = '20px';

            clonedEl.querySelectorAll('.truncate').forEach((node) => {
              node.classList.remove('truncate');
              node.style.whiteSpace = 'normal';
              node.style.overflow = 'visible';
              node.style.textOverflow = 'clip';
              node.style.wordBreak = 'break-word';
            });

            clonedEl.querySelectorAll('.min-w-0').forEach((node) => {
              node.style.minWidth = '0';
              node.style.flex = '1 1 0%';
            });
          }
        }
      });

      const imgData = canvas.toDataURL('image/png');
      const filename = `Planning_Revocations_${new Date().toISOString().slice(0, 10)}.png`;

      let copiedToClipboard = false;
      if (navigator.clipboard && navigator.clipboard.write) {
        try {
          const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
          if (blob) {
            const item = new ClipboardItem({ [blob.type]: blob });
            await navigator.clipboard.write([item]);
            copiedToClipboard = true;
          }
        } catch (clipErr) {
          console.error('Erreur lors de la copie dans le presse-papiers:', clipErr);
        }
      }

      if (navigator.share && navigator.canShare) {
        try {
          const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
          if (blob) {
            const file = new File([blob], filename, { type: 'image/png' });
            if (navigator.canShare({ files: [file] })) {
              await navigator.share({
                files: [file],
                title: 'Planning Révocations',
                text: 'Voici le planning des fiches envoyées au magasin à révoquer.'
              });
              if (copiedToClipboard) {
                alert("✅ Planning partagé !\n\nL'image a également été copiée dans votre presse-papiers (vous pouvez faire CTRL+V directement sur WhatsApp).");
              }
              return;
            }
          }
        } catch (shareErr) {
          console.error('Erreur Web Share:', shareErr);
        }
      }

      triggerImgDownload(imgData, filename);

      if (copiedToClipboard) {
        alert("✅ Planning généré et téléchargé !\n\nL'image a été automatiquement copiée dans votre presse-papiers. Vous pouvez faire CTRL+V directement dans votre groupe WhatsApp pour l'envoyer !");
      } else {
        alert("✅ Planning généré et téléchargé !\n\nL'image a été enregistrée sur votre appareil.");
      }
    } catch (e) {
      alert("Une erreur est survenue lors de la capture d'image : " + (e?.message || e));
    } finally {
      setShareRevokeBusy(false);
    }
  };

  const persistFicheHistory = async (ticketNumberFull, mode = 'finalize') => {
    let interventionId = ficheContext?.interventionId ? String(ficheContext.interventionId) : null;
    // GARANTIE: si l'interventionId est absent, on la crée/récupère ici avant de persister la fiche.
    if (!interventionId) {
      try {
        const plannedDateRaw = ficheContext?.plannedDate ? String(ficheContext.plannedDate).slice(0, 10) : null;
        const epvType = ficheContext?.epvType ? String(ficheContext.epvType).trim() : null;
        interventionId = await ensureInterventionForFiche({ site: siteForFiche, plannedDateRaw, epvType });
  
        if (interventionId) {
          setFicheContext((prev) => ({ ...(prev || {}), interventionId }));
        }
      } catch {
        interventionId = null;
      }
    }

    const ficheId = ficheContext?.ficheId ? String(ficheContext.ficheId) : null;

    if (ficheId) {
      await runOp('Enregistrement de la fiche…', async () => {
        await apiFetchJson(`/api/fiche-history/${encodeURIComponent(ficheId)}`, {
          method: 'PATCH',
          body: JSON.stringify({
            mode,
            ticketNumber: String(ticketNumberFull || '').trim(),
            signatureTypedName: String(signatureTypedName || '').trim(),
            signatureDrawnPng: String(signatureDrawnPng || '').trim()
          })
        });
      }, `${siteForFiche?.nameSite || ''} — ${mode}`);
      return;
    }

    await runOp('Enregistrement de la fiche…', async () => {
      await apiFetchJson('/api/fiche-history', {
        method: 'POST',
        body: JSON.stringify({
          ticketNumber: String(ticketNumberFull || '').trim(),
          siteId: siteForFiche?.id ? String(siteForFiche.id) : '',
          siteName: String(siteForFiche?.nameSite || '').trim(),
          technician: String(siteForFiche?.technician || '').trim(),
          plannedDate: ficheContext?.plannedDate ? String(ficheContext.plannedDate).slice(0, 10) : null,
          epvType: ficheContext?.epvType ? String(ficheContext.epvType).trim() : null,
          interventionId: interventionId ? String(interventionId) : null,
          signatureTypedName: String(signatureTypedName || '').trim(),
          signatureDrawnPng: String(signatureDrawnPng || '').trim()
        })
      });
    }, `${siteForFiche?.nameSite || ''} — ${mode}`);
  };

  const handleColisKitsGenerate = async (items) => {
    setColisKitsGenerating(true);
    setColisKitsResult(null);
    try {
      const data = await runOp('Génération des fiches kits vidange…', async () => apiFetchJson('/api/colis-kits-vidanges/generate', {
        method: 'POST',
        body: JSON.stringify({ items })
      }), `${Array.isArray(items) ? items.length : 0} kit(s)`);
      setColisKitsResult(data);
      // Refresh fiche history to show newly created fiches
      try { await loadFicheHistory(); } catch { /* ignore */ }
    } catch (e) {
      setColisKitsResult({ error: e?.message || 'Erreur lors de la génération.', fiches: [], errors: [{ error: e?.message || 'Erreur' }], total: 0 });
    } finally {
      setColisKitsGenerating(false);
    }
  };

  const loadStockMovements = async () => {
    setStockBusy(true);
    try {
      const data = await apiFetchJson('/api/stock', { method: 'GET' });
      setStockMovements(Array.isArray(data?.movements) ? data.movements : []);
      setStockSummary(data?.stock || {});
      setStockByGen(data?.stockByGen || {});
      setStockGeneratorTypes(Array.isArray(data?.generatorTypes) ? data.generatorTypes : []);
      setStockScopeZone(data?.scopeZone || null);
    } catch (e) {
      setStockMovements([]);
      setStockSummary({});
      setStockByGen({});
    } finally {
      setStockBusy(false);
    }
  };

  const handleCreateStockMovement = async (payload) => {
    const data = await runOp('Enregistrement du mouvement de stock…', async () => {
      const res = await apiFetchJson('/api/stock', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      await loadStockMovements();
      return res;
    });
    return data;
  };

  const handleDeleteStockMovement = async (id) => {
    await runOp('Suppression du mouvement de stock…', async () => {
      await apiFetchJson('/api/stock', {
        method: 'DELETE',
        body: JSON.stringify({ id })
      });
      await loadStockMovements();
    });
  };

  const goBatchFiche = async (delta) => {
    if (!isBatchFiche) return;
    const nextIndex = Number(batchFicheIndex) + Number(delta || 0);
    if (!Number.isFinite(nextIndex)) return;
    if (nextIndex < 0 || nextIndex >= batchFicheSites.length) return;
    setBatchFicheIndex(nextIndex);
    setSiteForFiche(batchFicheSites[nextIndex].site);
    const plannedDate = batchFicheSites[nextIndex]?.date ? String(batchFicheSites[nextIndex].date).slice(0, 10) : null;
    const epvType = batchFicheSites[nextIndex]?.type ? String(batchFicheSites[nextIndex].type).trim() : null;

    let interventionId = null;
    try {
      interventionId = await ensureInterventionForFiche({
        site: batchFicheSites[nextIndex].site,
        plannedDateRaw: plannedDate,
        epvType
      });
    } catch {
      interventionId = null;
    }

    let ficheId = null;
    try {
      ficheId = await createFicheDraft({ site: batchFicheSites[nextIndex].site, plannedDate, epvType, interventionId });
    } catch {
      ficheId = null;
    }

    setFicheContext({ plannedDate, epvType, interventionId, ficheId });
    setSignatureTypedName('');
    setSignatureDrawnPng('');
  };

  const handleMarkAsCompleted = (ficheId) => {
    const fiche = ficheHistory.find(f => f.id === ficheId);
    if (!fiche) return;

    // Trouver le site concerné
    const site = sites.find(s => s.id === fiche.siteId);
    if (!site) {
      alert('Site introuvable');
      return;
    }

    const intervalHours = Number(site.nh2A) - Number(site.nh1DV);
    const contractSeuil = Number(site.seuil || 250);
    const isWithinContract = Number.isFinite(intervalHours) ? intervalHours <= contractSeuil : null;

    // Mettre à jour le site: NH1 DV = NH2 A actuel, Date DV = aujourd'hui
    const updatedSites = sites.map(s => {
      if (s.id === fiche.siteId) {
        const newNh1DV = s.nh2A;
        const newDateDV = new Date().toISOString().split('T')[0];
        const regime = s.regime;
        const nhEstimated = calculateEstimatedNH(s.nh2A, s.dateA, regime);
        const diffNHs = 0; // Compteur repart à zéro
        const diffEstimated = calculateDiffNHs(newNh1DV, nhEstimated);
        const epvDates = calculateEPVDates(regime, s.dateA, newNh1DV, nhEstimated, s?.seuil);

        return {
          ...s,
          nh1DV: newNh1DV,
          dateDV: newDateDV,
          regime,
          nhEstimated,
          diffNHs,
          diffEstimated,
          ...epvDates
        };
      }
      return s;
    });

    setSites(updatedSites);

    // Mettre à jour le statut de la fiche
    const updatedHistory = ficheHistory.map(f => 
      f.id === ficheId ? {
        ...f,
        status: 'Effectuée',
        dateCompleted: new Date().toISOString(),
        intervalHours,
        contractSeuil,
        isWithinContract
      } : f
    );
    setFicheHistory(updatedHistory);
    saveFicheHistory(updatedHistory);

    alert('✅ Vidange marquée comme effectuée ! Le compteur a été réinitialisé.');
  };

  const handleImportExcel = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const scope = (isAdmin && authUser?.zone === 'BZV/POOL') ? 'toutes les zones' : `la zone ${String(authUser?.zone || '')}`;
    const ok = window.confirm(
      `Confirmer l'import Excel ?\n\nCe fichier va remplacer la liste des sites en base.\nFichier: ${file?.name || ''}`
    );
    if (!ok) {
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    const op = startOperation('Import Excel des sites…', file?.name || '');
    setImportBusy(true);
    setImportProgress(0);
    setImportStep('Lecture du fichier…');

    reader.onprogress = (evt) => {
      try {
        if (!evt || !evt.total) return;
        const pct = Math.max(0, Math.min(20, Math.round((evt.loaded / evt.total) * 20)));
        setImportProgress(pct);
      } catch {
        // ignore
      }
    };

    reader.onload = async (event) => {
      try {
        setImportStep('Analyse du fichier Excel…');
        setImportProgress((p) => Math.max(p, 25));
        const data = new Uint8Array(event.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(firstSheet);
        const isSuperAdmin = authUser?.role === 'admin' && authUser?.zone === 'BZV/POOL';

        setImportStep('Préparation des sites…');
        setImportProgress((p) => Math.max(p, 40));

        console.log('Données importées:', jsonData);
        console.log('Première ligne:', jsonData[0]);

        const importedSites = [];
        const total = Array.isArray(jsonData) ? jsonData.length : 0;
        for (let index = 0; index < total; index += 1) {
          const row = jsonData[index] || {};
          if (!row['Name Site'] && !row['NameSite']) {
            continue;
          }

          const nh1 = parseInt(row['NH1 DV'] || row['NH1DV'] || 0);
          const nh2 = parseInt(row['NH2 A'] || row['NH2A'] || 0);

          const dateDV = row['Date DV'] || row['DateDV'];
          const dateA = row['Date A'] || row['DateA'];

          let dateDVStr, dateAStr;

          if (typeof dateDV === 'number') {
            const dvDate = XLSX.SSF.parse_date_code(dateDV);
            dateDVStr = `${dvDate.y}-${String(dvDate.m).padStart(2, '0')}-${String(dvDate.d).padStart(2, '0')}`;
          } else if (dateDV) {
            dateDVStr = dateDV;
          } else {
            dateDVStr = new Date().toISOString().split('T')[0];
          }

          if (typeof dateA === 'number') {
            const aDate = XLSX.SSF.parse_date_code(dateA);
            dateAStr = `${aDate.y}-${String(aDate.m).padStart(2, '0')}-${String(aDate.d).padStart(2, '0')}`;
          } else if (dateA) {
            dateAStr = dateA;
          } else {
            dateAStr = new Date().toISOString().split('T')[0];
          }

          const regime = calculateRegime(nh1, nh2, dateDVStr, dateAStr);
          const nhEstimated = calculateEstimatedNH(nh2, dateAStr, regime);
          const diffNHs = calculateDiffNHs(nh1, nh2);
          const diffEstimated = calculateDiffNHs(nh1, nhEstimated);
          const epvDates = calculateEPVDates(regime, dateAStr, nh1, nhEstimated, 250);

          let retired = false;
          const retireValue = row['Retiré'] || row['Retire'] || row['retired'];
          if (retireValue === 'VRAI' || retireValue === true || retireValue === 'TRUE' || retireValue === 1) {
            retired = true;
          }

          const zoneRaw = row['Zone'] || row['zone'] || row['ZONE'] || '';
          const zone = String(zoneRaw || '').trim().toUpperCase();
          const normalizedZone =
          zone === 'BZV/POOL' || zone === 'PNR/KOUILOU' || zone === 'UPCN'
            ? zone
            : '';

          importedSites.push({
            id: Date.now() + index,
            ...(isSuperAdmin && normalizedZone ? { zone: normalizedZone } : {}),
            nameSite: row['Name Site'] || row['NameSite'] || `Site ${index + 1}`,
            idSite: row['ID Site'] || row['IDSite'] || row['Id Site'] || `ID${index + 1}`,
            technician: row['Techniciens'] || row['Technicians'] || row['Technicien'] || row['Technician'] || 'Non assigné',
            generateur: row['Generateur'] || row['Générateur'] || row['GENERATEUR'] || 'Non spécifié',
            capacite: row['Capacité'] || row['Capacite'] || row['CAPACITE'] || 'Non spécifié',
            kitVidange: row['Kit Vidange'] || row['KitVidange'] || row['KIT VIDANGE'] || 'Non spécifié',
            regime,
            nh1DV: nh1,
            dateDV: dateDVStr,
            nh2A: nh2,
            dateA: dateAStr,
            nhEstimated,
            diffNHs,
            diffEstimated,
            seuil: 250,
            retired,
            ...epvDates
          });

          if (index % 50 === 0) {
            const pct = 40 + Math.round(((index + 1) / Math.max(1, total)) * 40);
            setImportProgress((p) => Math.max(p, Math.min(80, pct)));
            setImportStep(`Préparation des sites… (${index + 1}/${total})`);
          }
        }

        setImportProgress((p) => Math.max(p, 80));

        setImportStep('Envoi vers le serveur…');
        setImportProgress((p) => Math.max(p, 85));
        op.update({ detail: `Envoi de ${importedSites.length} site(s) vers le serveur…` });
        console.log('Sites importés:', importedSites);
        await apiFetchJson('/api/sites/bulk-replace', {
          method: 'POST',
          body: JSON.stringify({ sites: importedSites })
        });
        setImportStep('Actualisation…');
        setImportProgress((p) => Math.max(p, 95));
        await loadData();
        setImportProgress(100);
        op.dismiss();
        alert(`✅ ${importedSites.length} sites importés avec succès !`);
      } catch (error) {
        console.error('Erreur lors de l\'import:', error);
        op.dismiss();
        alert(`❌ Erreur lors de l\'import du fichier Excel: ${error?.message || 'Erreur inconnue.'}`);
      } finally {
        op.dismiss();
        setImportBusy(false);
        setTimeout(() => {
          setImportStep('');
          setImportProgress(0);
        }, 500);
      }
    };
    reader.readAsArrayBuffer(file);
    e.target.value = '';
  };

  const handleImportConsoleRms = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!isAdmin && !isAnyManager) {
      alert('Accès interdit.');
      e.target.value = '';
      return;
    }

    const ok = window.confirm(
      `Confirmer l'import CONSOLE RMS ?\n\n` +
      `Ce fichier va mettre à jour UNIQUEMENT le champ NH2 A (et Date A) des sites existants.\n` +
      `NH1 DV et Date DV ne seront JAMAIS modifiés.\n` +
      `Les sites avec NH2 A < NH1 DV ou NH2 A anormalement élevé seront mis en quarantaine pour traitement manuel.\n\n` +
      `Fichier: ${file?.name || ''}`
    );
    if (!ok) {
      e.target.value = '';
      return;
    }

    const parseExcelDateToYmd = (value) => {
      if (value == null || String(value).trim() === '') return '';
      if (typeof value === 'number') {
        try {
          const d = XLSX.SSF.parse_date_code(value);
          if (!d || !d.y || !d.m || !d.d) return '';
          return `${d.y}-${String(d.m).padStart(2, '0')}-${String(d.d).padStart(2, '0')}`;
        } catch {
          return '';
        }
      }
      const raw = String(value).trim();
      if (!raw) return '';
      if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);
      const m1 = raw.match(/^(\d{2})[\/\.\-](\d{2})[\/\.\-](\d{4})/);
      if (m1) return `${m1[3]}-${m1[2]}-${m1[1]}`;
      return raw.slice(0, 10);
    };

    const reader = new FileReader();
    const op = startOperation('Import CONSOLE RMS…', file?.name || '');
    setConsoleRmsImportBusy(true);
    setConsoleRmsImportProgress(5);
    setConsoleRmsImportStep('Lecture du fichier…');

    reader.onprogress = (evt) => {
      try {
        if (!evt || !evt.total) return;
        const pct = Math.max(0, Math.min(15, Math.round((evt.loaded / evt.total) * 15)));
        setConsoleRmsImportProgress(pct);
      } catch {
        // ignore
      }
    };

    reader.onload = async (event) => {
      try {
        setConsoleRmsImportStep('Analyse Excel…');
        setConsoleRmsImportProgress((p) => Math.max(p, 20));

        const data = new Uint8Array(event.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonRows = XLSX.utils.sheet_to_json(sheet);

        setConsoleRmsImportStep('Préparation…');
        setConsoleRmsImportProgress((p) => Math.max(p, 35));

        const rows = (Array.isArray(jsonRows) ? jsonRows : []).map((r, idx) => {
          const idSite = String(r?.['ID Site'] || r?.['IDSite'] || r?.['Id Site'] || r?.['idSite'] || '').trim();

          const nh2Raw = r?.['NH2 A'] ?? r?.['NH2A'] ?? r?.['nh2A'];
          const dateARaw = r?.['Date A'] ?? r?.['DateA'] ?? r?.['dateA'];

          const nh2A =
            nh2Raw == null || String(nh2Raw).trim() === ''
              ? null
              : Number(String(nh2Raw).replace(',', '.'));

          const dateA = parseExcelDateToYmd(dateARaw) || '';

          return {
            idSite,
            nh2A: Number.isFinite(nh2A) ? nh2A : null,
            dateA,
            _row: idx + 2
          };
        });

        setConsoleRmsImportStep('Envoi serveur…');
        setConsoleRmsImportProgress((p) => Math.max(p, 60));
        op.update({ detail: `Contrôle de cohérence de ${rows.length} ligne(s) côté serveur…` });

        const res = await apiFetchJson('/api/sites/console-rms-import', {
          method: 'POST',
          body: JSON.stringify({
            filename: file?.name || null,
            rows: rows.map(({ idSite, nh2A, dateA }) => ({ idSite, nh2A, dateA }))
          })
        });

        setConsoleRmsImportStep('Actualisation…');
        setConsoleRmsImportProgress((p) => Math.max(p, 90));
        await loadData();

        setConsoleRmsImportProgress(100);

        const updated = Number(res?.updated || 0);
        const ignored = Number(res?.ignored || 0);
        const skipped = Number(res?.skipped || 0);
        const quarantined = Number(res?.quarantined || 0);
        const quarantineFailed = Number(res?.quarantineFailed || 0);
        const ignoredRetired = Number(res?.ignoredRetired || 0);
        const ignoredMissingId = Number(res?.ignoredMissingId || 0);
        const ignoredUnknownId = Number(res?.ignoredUnknownId || 0);
        const ignoredBadDate = Number(res?.ignoredBadDate || 0);
        const ignoredDateBeforeDv = Number(res?.ignoredDateBeforeDv || 0);
        const ignoredDecrease = Number(res?.ignoredDecrease || 0);
        const ignoredNoiseDecrease = Number(res?.ignoredNoiseDecrease || 0);
        const autoDismissedRetired = Number(res?.autoDismissedRetired || 0);
        const quarantineDeduped = Number(res?.quarantineDeduped || 0);
        const ignoredNhBelowDv = Number(res?.ignoredNhBelowDv || 0);
        const quarantinedNhBelowDv = Number(res?.quarantinedNhBelowDv || 0);
        const quarantinedNhAbnormallyHigh = Number(res?.quarantinedNhAbnormallyHigh || 0);
        const quarantinedRetired = Number(res?.quarantinedRetired || 0);
        const quarantinedOther = Number(res?.quarantinedOther || 0);
        const quarantinedSamples = Array.isArray(res?.quarantinedSamples) ? res.quarantinedSamples : [];

        const details =
          ignored > 0
            ?
              `\n\nDétails ignorés:\n` +
              (ignoredMissingId > 0 ? `- ID Site manquant: ${ignoredMissingId}\n` : '') +
              (ignoredUnknownId > 0 ? `- ID Site inconnu: ${ignoredUnknownId}\n` : '') +
              (ignoredRetired > 0 ? `- Site retiré: ${ignoredRetired}\n` : '') +
              (ignoredBadDate > 0 ? `- Date invalide/dans le futur: ${ignoredBadDate}\n` : '') +
              (ignoredDateBeforeDv > 0 ? `- Date A < Date DV: ${ignoredDateBeforeDv}\n` : '') +
              (ignoredDecrease > 0 ? `- Baisse NH bloquée: ${ignoredDecrease}\n` : '') +
              (ignoredNoiseDecrease > 0 ? `- Micro-recul ignoré (bruit relecture): ${ignoredNoiseDecrease}\n` : '') +
              (ignoredNhBelowDv > 0 ? `- NH < NH1 DV: ${ignoredNhBelowDv}\n` : '')
            : '';

        const rmsReasonLabel = (r) =>
          r === 'nh_below_dv' ? 'NH2 A < NH1 DV' :
          r === 'parasite_high' ? 'Valeur parasitée' :
          r === 'parasite_step' ? 'Saut de compteur impossible' :
          r === 'decrease' ? 'Compteur < dernier relevé' :
          r === 'date_regression' ? 'Date < dernier relevé' :
          r === 'date_before_dv' ? 'Date < Date DV' :
          r === 'future_date' ? 'Date future' :
          r === 'retired_site' ? 'Site retiré' :
          String(r || 'Incohérence');

        const quarantineDetails =
          quarantined > 0
            ?
              `\n\n⚠️ Sites en quarantaine (persistés — centre de quarantaine):\n` +
              (quarantinedNhBelowDv > 0 ? `- NH2 A < NH1 DV: ${quarantinedNhBelowDv}\n` : '') +
              (quarantinedNhAbnormallyHigh > 0 ? `- Valeur parasitée (>24H/J): ${quarantinedNhAbnormallyHigh}\n` : '') +
              (quarantinedRetired > 0 ? `- Relevé sur site retiré: ${quarantinedRetired}\n` : '') +
              (quarantinedOther > 0 ? `- Autres incohérences: ${quarantinedOther}\n` : '') +
              (quarantinedSamples.length > 0
                ? `\nExemples:\n` +
                  quarantinedSamples.slice(0, 10).map((s) =>
                    `  • ${s.idSite || '?'} — ${rmsReasonLabel(s.reason)} (NH2 A: ${s.nh2A ?? '?'}, NH1 DV: ${s.prevNh1DV ?? '?'})`
                  ).join('\n')
                : ''
              )
            : '';

        op.dismiss();
        alert(
          `✅ Import CONSOLE RMS terminé.\n\n` +
          `Sites mis à jour: ${updated}\n` +
          `Lignes ignorées (ID inconnu / invalide): ${ignored}\n` +
          `Lignes sans valeur (NH2 A & Date A vides): ${skipped}\n` +
          `Sites en quarantaine: ${quarantined}\n` +
          `Sites retirés auto-classés (audit, aucune action): ${autoDismissedRetired}` +
          (quarantineDeduped > 0
            ? `\nIncohérences déjà tranchées (dédupliquées): ${quarantineDeduped}`
            : '') +
          (quarantineFailed > 0
            ? `\n⚠️ Incohérences NON persistées (erreur écriture quarantaine): ${quarantineFailed} — à vérifier.`
            : '') +
          details +
          quarantineDetails
        );

        await loadNhQuarantineCount();
        if (quarantined > 0) {
          setQuarantineOpen(true);
        }
      } catch (err) {
        op.dismiss();
        alert(err?.message || 'Erreur lors de l’import CONSOLE RMS.');
      } finally {
        op.dismiss();
        setConsoleRmsImportBusy(false);
        setTimeout(() => {
          setConsoleRmsImportStep('');
          setConsoleRmsImportProgress(0);
        }, 500);
      }
    };

    reader.readAsArrayBuffer(file);
    e.target.value = '';
  };

  // Import NOC curatifs : travaux hors vidanges (extractions service NOC client).
  // Colonnes attendues : Site/ID Site + Actual WO Date + Number + Description
  // + Generator Run Hours → alimente le journal Historique GE des sites.
  const handleImportGeCuratives = (e) => {
    const file = e?.target?.files?.[0];
    if (!file) return;
    if (!(isAdmin || isAnyManager)) {
      alert('Accès interdit.');
      e.target.value = '';
      return;
    }

    const ok = window.confirm(
      `Confirmer l'import NOC curatifs ?\n\n` +
      `Les travaux (remplacements, réparations, pose/dépose…) seront insérés dans les fiches Historique GE des sites concernés.\n` +
      `Colonnes recherchées : Site (ID Site / Location / Asset) + Actual WO Date (sinon Closed) + Number + Description + Generator Run Hours.\n\n` +
      `Fichier: ${file?.name || ''}`
    );
    if (!ok) {
      e.target.value = '';
      return;
    }

    const parseExcelDateToYmd = (value) => {
      if (value == null || String(value).trim() === '') return '';
      if (typeof value === 'number') {
        try {
          const d = XLSX.SSF.parse_date_code(value);
          if (!d || !d.y || !d.m || !d.d) return '';
          return `${d.y}-${String(d.m).padStart(2, '0')}-${String(d.d).padStart(2, '0')}`;
        } catch {
          return '';
        }
      }
      const raw = String(value).trim();
      if (!raw) return '';
      if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);
      const m1 = raw.match(/^(\d{2})[\/\.\-](\d{2})[\/\.\-](\d{4})/);
      if (m1) return `${m1[3]}-${m1[2]}-${m1[1]}`;
      const m2 = raw.match(/^(\d{2})[\/\.\-](\d{2})[\/\.\-](\d{2})$/);
      if (m2) return `20${m2[3]}-${m2[2]}-${m2[1]}`;
      return '';
    };

    const pickCol = (row, names) => {
      for (const n of names) {
        if (row[n] !== undefined && row[n] !== null && String(row[n]).trim() !== '') return row[n];
      }
      return undefined;
    };

    const reader = new FileReader();
    const op = startOperation('Import NOC curatifs…', file?.name || '');
    setGeCurativesImportBusy(true);
    setGeCurativesImportProgress(5);
    setGeCurativesImportStep('Lecture du fichier…');

    reader.onload = async (event) => {
      try {
        setGeCurativesImportStep('Analyse Excel…');
        setGeCurativesImportProgress((p) => Math.max(p, 20));

        const data = new Uint8Array(event.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonRows = XLSX.utils.sheet_to_json(sheet);

        setGeCurativesImportStep('Préparation…');
        setGeCurativesImportProgress((p) => Math.max(p, 40));

        const items = (Array.isArray(jsonRows) ? jsonRows : [])
          .map((r) => {
            const siteRef = String(
              pickCol(r, ['ID Site', 'Id Site', 'idSite', 'Site ID', 'Site', 'Site Name', 'Location', 'Asset Location', 'Asset', 'Customer Site', 'name_site', 'id_site']) || ''
            ).trim();
            const eventDate = parseExcelDateToYmd(pickCol(r, ['Actual WO Date', 'ActualWODate', 'Closed', 'WO Date', 'Date', 'Work Date', 'Completed Date', 'Actual Date']));
            const woNumber = String(pickCol(r, ['Number', 'WO Number', 'N°', 'No', 'Ticket', 'Work Order']) || '').trim();
            const description = String(pickCol(r, ['Description', 'Short description', 'Tx. Exécut.', 'Work Description', 'Summary']) || '').trim();
            const runRaw = pickCol(r, ['Generator Run Hours', 'Run Hours', 'GeneratorRunHours', 'N. Heures', 'N.Heures', 'NH']);
            const runHours = runRaw == null || String(runRaw).trim() === '' ? null : Number(String(runRaw).replace(',', '.').replace(/ | /g, ''));
            // « Short description » porte les types (FullPMWO, DG Service).
            // FullPMWO + DG Service*/Done = Yes/True → vidange, sinon
            // FullPMWO simple (pas une vidange).
            const shortDesc = String(pickCol(r, ['Short description', 'Short Description', 'Short desc', 'Shortdesc']) || '').trim();
            const dgYes = (v) => /^(yes|true|oui|1)$/i.test(String(v ?? '').trim());
            const isDg = dgYes(r['DG Service']) || dgYes(r['DG Service Done']) || /\bDG\s*SERVICE\b/i.test(shortDesc);
            const lifecycle = /\b(DEPOSE|POSE)\b|REMPLACEMENT|CHANGEMENT/i.test(`${description} ${shortDesc}`);
            const kind = !lifecycle && (/VIDANGE/i.test(`${description} ${shortDesc}`) || isDg) ? 'vidange' : undefined;
            return {
              siteId: siteRef,
              eventDate,
              woNumber,
              description: description || (kind === 'vidange' ? 'VIDANGE' : ''),
              runHours: Number.isFinite(runHours) ? runHours : null,
              kind
            };
          })
          .filter((r) => r.siteId || r.eventDate || r.description || r.woNumber);

        if (!items.length) {
          op.dismiss();
          alert('Aucune ligne exploitable trouvée.\n\nColonnes attendues : Site (ID Site / Location / Asset), Actual WO Date (ou Closed), Number, Description, Generator Run Hours.');
          return;
        }

        setGeCurativesImportStep('Envoi serveur…');
        setGeCurativesImportProgress((p) => Math.max(p, 60));
        op.update({ detail: `${items.length} travaux à insérer…` });

        const res = await apiFetchJson('/api/ge-history/events', {
          method: 'POST',
          body: JSON.stringify({ filename: file?.name || null, items })
        });

        setGeCurativesImportProgress(100);
        op.dismiss();

        const errs = Array.isArray(res?.errors) ? res.errors : [];
        alert(
          `✅ Import NOC curatifs terminé.\n\n` +
          `Insérés: ${res?.inserted || 0}\n` +
          `Mis à jour: ${res?.updated || 0}\n` +
          `Ignorés: ${res?.skipped || 0}\n` +
          `Fiches GE ouvertes (POSE): ${res?.lifecycle?.opened || 0}\n` +
          `Fiches GE archivées (DEPOSE): ${res?.lifecycle?.closed || 0}\n` +
          `Fiches GE déduites automatiquement: ${res?.autoDeployments || 0}` +
          (errs.length ? `\n\nDétails:\n${errs.slice(0, 12).map((x) => `• ${x}`).join('\n')}${errs.length > 12 ? `\n… +${errs.length - 12} autre(s)` : ''}` : '')
        );
      } catch (err) {
        op.dismiss();
        alert(err?.message || 'Erreur lors de l’import NOC curatifs.');
      } finally {
        setGeCurativesImportBusy(false);
        setTimeout(() => {
          setGeCurativesImportStep('');
          setGeCurativesImportProgress(0);
        }, 500);
      }
    };

    reader.readAsArrayBuffer(file);
    e.target.value = '';
  };

  // Import VIDANGES DONE : déclare en masse les vidanges effectuées
  // (colonnes : ID Site, NH1 DV, Date DV). Sémantique identique à
  // "Effectuer une vidange" par site : baseline + état réel préservé +
  // recalcul + intervention done + fiche Effectuée.
  const handleImportVidanges = (e) => {
    const file = e?.target?.files?.[0];
    if (!file) return;
    if (!(isAdmin || isAnyManager)) {
      alert('Accès interdit.');
      e.target.value = '';
      return;
    }

    const ok = window.confirm(
      `Confirmer l'import VIDANGES DONE ?\n\n` +
      `Ce fichier déclare des vidanges effectuées : NH1 DV et Date DV seront mis à jour\n` +
      `pour chaque site (même sémantique qu'"Effectuer une vidange"), avec recalcul\n` +
      `des projections et fiche marquée "Effectuée".\n` +
      `Les relevés réels postérieurs à une vidange déclarée sont préservés.\n\n` +
      `Colonnes attendues: "ID Site", "NH1 DV", "Date DV"\n` +
      `Fichier: ${file?.name || ''}`
    );
    if (!ok) {
      e.target.value = '';
      return;
    }

    const parseExcelDateToYmd = (value) => {
      if (value == null || String(value).trim() === '') return '';
      if (typeof value === 'number') {
        try {
          const d = XLSX.SSF.parse_date_code(value);
          if (!d || !d.y || !d.m || !d.d) return '';
          return `${d.y}-${String(d.m).padStart(2, '0')}-${String(d.d).padStart(2, '0')}`;
        } catch {
          return '';
        }
      }
      const raw = String(value).trim();
      if (!raw) return '';
      if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);
      const m1 = raw.match(/^(\d{2})[\/\.\-](\d{2})[\/\.\-](\d{4})/);
      if (m1) return `${m1[3]}-${m1[2]}-${m1[1]}`;
      return raw.slice(0, 10);
    };

    const reader = new FileReader();
    const op = startOperation('Import VIDANGES DONE…', file?.name || '');
    setVidangesImportBusy(true);
    setVidangesImportProgress(5);
    setVidangesImportStep('Lecture du fichier…');

    reader.onprogress = (evt) => {
      try {
        if (!evt || !evt.total) return;
        const pct = Math.max(0, Math.min(15, Math.round((evt.loaded / evt.total) * 15)));
        setVidangesImportProgress(pct);
      } catch {
        // ignore
      }
    };

    reader.onload = async (event) => {
      try {
        setVidangesImportStep('Analyse Excel…');
        setVidangesImportProgress((p) => Math.max(p, 20));

        const data = new Uint8Array(event.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        // Parsing tolérant : en-têtes détectées par scan (ligne de titre possible),
        // noms de colonnes normalisés (accents, espaces insécables, casse).
        const aoa = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });

        const normCol = (k) => {
          const isWs = (cp) => cp === 0x20 || cp === 0x9 || cp === 0xa || cp === 0xd ||
            cp === 0xa0 || (cp >= 0x2000 && cp <= 0x200a) || cp === 0x202f ||
            cp === 0x205f || cp === 0x3000 || cp === 0xfeff || (cp >= 0x200b && cp <= 0x200d);
          return String(k || '')
            .normalize('NFD')
            .split('')
            .filter((c) => { const cp = c.codePointAt(0); return !(cp >= 0x300 && cp <= 0x36f); })
            .map((c) => (isWs(c.codePointAt(0)) ? ' ' : c))
            .join('')
            .split(' ')
            .filter(Boolean)
            .join(' ')
            .toLowerCase();
        };
        const ID_COLS = ['id site', 'idsite', 'id_site', 'site id', 'siteid', 'id'];
        const NH_COLS = ['nh1 dv', 'nh1dv', 'nh1_dv', 'nh dv', 'nhdv', 'nh1'];
        const DV_COLS = ['date dv', 'datedv', 'date_dv', 'date de vidange', 'date vidange', 'dv'];
        const findCol = (headers, candidates) => headers.findIndex((h) => candidates.includes(h));

        setVidangesImportStep('Préparation…');
        setVidangesImportProgress((p) => Math.max(p, 35));

        // Repérer la ligne d'en-têtes : celle qui contient une colonne "ID Site"
        let headerIdx = -1;
        for (let i = 0; i < Math.min(aoa.length, 15); i += 1) {
          const headers = (Array.isArray(aoa[i]) ? aoa[i] : []).map(normCol);
          if (findCol(headers, ID_COLS) >= 0) { headerIdx = i; break; }
        }
        if (headerIdx === -1) {
          throw new Error(
            'Colonne "ID Site" introuvable dans le fichier.\n' +
            'En-têtes attendues : "ID Site", "NH1 DV", "Date DV".'
          );
        }
        const headers = (Array.isArray(aoa[headerIdx]) ? aoa[headerIdx] : []).map(normCol);
        const colId = findCol(headers, ID_COLS);
        const colNh = findCol(headers, NH_COLS);
        const colDv = findCol(headers, DV_COLS);
        if (colNh === -1 || colDv === -1) {
          throw new Error(
            `Colonnes introuvables : ${colNh === -1 ? '"NH1 DV" ' : ''}${colDv === -1 ? '"Date DV"' : ''}\n` +
            `En-têtes détectées : ${(Array.isArray(aoa[headerIdx]) ? aoa[headerIdx] : []).filter((c) => String(c || '').trim()).join(' | ')}`
          );
        }

        const rows = [];
        for (let i = headerIdx + 1; i < aoa.length; i += 1) {
          const arr = Array.isArray(aoa[i]) ? aoa[i] : [];
          const idSite = String(arr[colId] || '').trim();
          const nh1Raw = arr[colNh];
          const dvRaw = arr[colDv];
          // Ligne totalement vide → ignorée en amont (pas rapportée)
          if (!idSite && String(nh1Raw || '').trim() === '' && String(dvRaw || '').trim() === '') continue;
          const nh1DV =
            nh1Raw == null || String(nh1Raw).trim() === ''
              ? null
              : Number(String(nh1Raw).replace(',', '.'));
          const dateDV = parseExcelDateToYmd(dvRaw) || '';
          rows.push({ idSite, nh1DV: Number.isFinite(nh1DV) ? nh1DV : null, dateDV });
        }

        setVidangesImportStep('Envoi serveur…');
        setVidangesImportProgress((p) => Math.max(p, 60));
        op.update({ detail: `Application de ${rows.length} vidange(s) déclarée(s)…` });

        const res = await apiFetchJson('/api/sites/vidanges-import', {
          method: 'POST',
          body: JSON.stringify({ filename: file?.name || null, rows })
        });

        setVidangesImportProgress((p) => Math.max(p, 90));
        await loadData();
        await loadFicheHistory();
        await loadInterventions();
        bumpInterventionsUiRev();
        try { await loadNhQuarantineCount(); } catch { /* badge non bloquant */ }

        setVidangesImportProgress(100);

        const applied = Number(res?.applied || 0);
        const appliedRetro = Number(res?.appliedRetro || 0);
        const appliedReset = Number(res?.appliedReset || 0);
        const appliedRegress = Number(res?.appliedRegress || 0);
        const skipped = Number(res?.skipped || 0);
        const errors = Number(res?.errors || 0);
        const skippedSamples = Array.isArray(res?.skippedSamples) ? res.skippedSamples : [];

        const reasonLabel = (r) =>
          r === 'missing_id_site' ? 'ID Site manquant' :
          r === 'unknown_id_site' ? 'ID Site inconnu' :
          r === 'retired_site' ? 'Site retiré' :
          r === 'invalid_nh' ? 'Compteur invalide' :
          r === 'invalid_date' ? 'Date invalide' :
          r === 'future_date' ? 'Date dans le futur' :
          r === 'before_dv' ? 'Antérieure à la dernière baseline' :
          r === 'conflict' ? 'Conflit données (compteur > relevés)' :
          r === 'already_done' ? 'Vidange déjà enregistrée' :
          r === 'write_error' ? 'Erreur écriture' :
          String(r || 'Ignoré');

        op.dismiss();
        alert(
          `✅ Import VIDANGES DONE terminé.\n\n` +
          `Vidanges appliquées: ${applied}\n` +
          (appliedRetro > 0 ? `- dont rétroactives (état réel préservé): ${appliedRetro}\n` : '') +
          (appliedReset > 0 ? `- dont reset compteur (NH < ancienne baseline): ${appliedReset}\n` : '') +
          (appliedRegress > 0 ? `- dont compteur en recul vs dernier relevé: ${appliedRegress}\n` : '') +
          `Lignes ignorées: ${skipped}` +
          (errors > 0 ? `\n⚠️ Erreurs d'écriture: ${errors} — à vérifier.` : '') +
          (skippedSamples.length > 0
            ? `\n\nDétails ignorés:\n` +
              skippedSamples.slice(0, 12).map((s) =>
                `  • L${s.row} ${s.idSite || '?'} — ${reasonLabel(s.reason)}` +
                (s.doneDate ? ` (${s.doneDate}` : '') +
                (s.nhNow != null ? `, ${s.nhNow}H` : '') +
                (s.doneDate || s.nhNow != null ? ')' : '')
              ).join('\n')
            : '')
        );
      } catch (err) {
        op.dismiss();
        alert(err?.message || "Erreur lors de l'import VIDANGES DONE.");
      } finally {
        op.dismiss();
        setVidangesImportBusy(false);
        setTimeout(() => {
          setVidangesImportStep('');
          setVidangesImportProgress(0);
        }, 500);
      }
    };

    reader.readAsArrayBuffer(file);
    e.target.value = '';
  };

  const handleExportExcel = async () => {
    const ok = window.confirm('Exporter la liste des sites en Excel ?');
    if (!ok) return;

    const done = await runExport({
      label: 'Export Excel (sites)…',
      fn: async () => {
        const exportData = sites.map(site => {
          const updatedSite = getUpdatedSite(site);
          return {
            'Techniciens': updatedSite.technician,
            'ID Site': updatedSite.idSite,
            'Name Site': updatedSite.nameSite,
            'Generateur': updatedSite.generateur,
            'Capacité': updatedSite.capacite,
            'Kit Vidange': updatedSite.kitVidange,
            'Régime': updatedSite.regime,
            'NH1 DV': updatedSite.nh1DV,
            'Date DV': formatDate(updatedSite.dateDV),
            'NH2 A': updatedSite.nh2A,
            'Date A': formatDate(updatedSite.dateA),
            'Date updatée': formatDateTime(updatedSite.updatedAt),
            'NH updaté': updatedSite.nhEstimated,
            'Diff NHs': updatedSite.diffNHs,
            'Diff updatée': updatedSite.diffEstimated,
            'Seuil': updatedSite.seuil,
            'Date EPV 1': formatDate(updatedSite.epv1),
            'Jours EPV 1': getDaysUntil(updatedSite.epv1),
            'Date EPV 2': formatDate(updatedSite.epv2),
            'Jours EPV 2': getDaysUntil(updatedSite.epv2),
            'Date EPV 3': formatDate(updatedSite.epv3),
            'Jours EPV 3': getDaysUntil(updatedSite.epv3),
            'Retiré': updatedSite.retired ? 'VRAI' : 'FAUX'
          };
        });

        exportXlsx({
          fileBaseName: `Planning_Vidanges_${new Date().toISOString().split('T')[0]}`,
          sheets: [{ name: 'Vidanges', rows: exportData }]
        });
      }
    });

    if (done) alert('✅ Export Excel généré.');
  };

  const exportXlsx = ({ fileBaseName, sheets }) => {
    const base = String(fileBaseName || 'export').trim() || 'export';
    const safeBase = base.replace(/[\/:*?"<>|]+/g, '_');
    const wb = XLSX.utils.book_new();
    if (exportBusyRef.current) {
      setExportProgress((p) => Math.max(p, 55));
    }
    (Array.isArray(sheets) ? sheets : []).forEach((sh, idx) => {
      const nameRaw = String(sh?.name || `Feuille${idx + 1}`);
      const name = nameRaw.trim().slice(0, 31) || `Feuille${idx + 1}`;
      const rows = Array.isArray(sh?.rows) ? sh.rows : [];
      console.log('[exportXlsx] sheet:', name, 'rows count:', rows.length, 'first row:', rows[0]);
      const ws = XLSX.utils.json_to_sheet(rows);

      const rowToMaxLines = new Map();
      for (const k of Object.keys(ws || {})) {
        if (!k || k[0] === '!') continue;
        const cell = ws[k];
        if (!cell || typeof cell.v !== 'string') continue;
        if (cell.v.includes('\n')) {
          const existingAlign = (cell.s || {}).alignment || {};
          cell.s = {
            ...(cell.s || {}),
            alignment: { ...existingAlign, wrapText: true, vertical: existingAlign.vertical || 'top' }
          };
          try {
            const rc = XLSX.utils.decode_cell(k);
            if (rc && Number.isFinite(rc.r)) {
              const lines = String(cell.v).split(/\r?\n/).length;
              const prev = Number(rowToMaxLines.get(rc.r) || 0);
              if (lines > prev) rowToMaxLines.set(rc.r, lines);
            }
          } catch {
            // ignore
          }
        }
      }

      if (rowToMaxLines.size > 0) {
        const max = Math.max(...Array.from(rowToMaxLines.keys()));
        const out = Array.isArray(ws['!rows']) ? ws['!rows'].slice() : [];
        while (out.length <= max) out.push(null);
        for (const [r, lines] of rowToMaxLines.entries()) {
          const prev = out[r] || {};
          const baseHpt = 18;
          const hpt = Math.max(Number(prev.hpt || 0), baseHpt * Math.max(1, Number(lines || 1)));
          const hpx = Math.max(Number(prev.hpx || 0), Math.round(hpt * (96 / 72)));
          out[r] = { ...prev, hpt, hpx };
        }
        ws['!rows'] = out;
      }

      XLSX.utils.book_append_sheet(wb, ws, name);
    });
    if (exportBusyRef.current) {
      setExportProgress((p) => Math.max(p, 80));
    }
    XLSX.writeFile(wb, `${safeBase}.xlsx`);
    if (exportBusyRef.current) {
      setExportProgress((p) => Math.max(p, 95));
    }
  };

  const computeDashboardData = (yyyymm) => {
    const techFilter = String(filterTechnician || 'all');
    const zoneActive = managerZoneLock || (showZoneFilter && dashboardZone && dashboardZone !== 'ALL' ? String(dashboardZone) : '');
    const dashboardSites = sites
      .map(getUpdatedSite)
      .filter((s) => !zoneActive || String(s?.zone || '').trim() === zoneActive);

    const plannedByEpv = dashboardSites
      .filter((s) => s && !s.retired)
      .flatMap((site) => {
        return [
          { type: 'EPV1', date: site.epv1 },
          { type: 'EPV2', date: site.epv2 },
          { type: 'EPV3', date: site.epv3 }
        ]
          .filter((ev) => ev.date && String(ev.date).slice(0, 7) === yyyymm)
          .map((ev) => ({
            key: `${site.id}|${ev.type}|${ev.date}`,
            siteId: site.id,
            siteName: site.nameSite,
            technician: site.technician,
            epvType: ev.type,
            plannedDate: ev.date,
            dateDV: site.dateDV,
            nh1DV: site.nh1DV
          }));
      });

    // Toutes les vidanges réalisées (filtres zone/tech appliqués une fois).
    // Source : flux KPI complet (sans limite 500) — ficheHistory en secours.
    const fichesSource = kpiFiches.length ? kpiFiches : ficheHistory;
    const doneAll = fichesSource
      .filter((f) => f && f.status === 'Effectuée')
      .filter((f) => !zoneActive || String(f?.zone || '').trim() === zoneActive)
      .filter((f) => techFilter === 'all' || normTechName(f.technician) === normTechName(techFilter));

    // « Effectuées du mois » = par date de réalisation (dateCompleted),
    // pas par date planifiée — une vidange faite hors planification
    // (planned_date 'N/A') compte quand même dans le mois où elle a eu lieu.
    const doneInMonth = doneAll.filter(
      (f) => String(f.dateCompleted || f.plannedDate || '').slice(0, 7) === yyyymm
    );

    const plannedByFiches = doneAll
      .filter((f) => f.plannedDate && String(f.plannedDate).slice(0, 7) === yyyymm)
      .map((f) => ({
        key: `${f.siteId}|${f.epvType || ''}|${f.plannedDate}`,
        siteId: f.siteId,
        siteName: f.siteName,
        technician: f.technician,
        epvType: f.epvType,
        plannedDate: f.plannedDate,
        dateDV: f.dateDV,
        nh1DV: f.nh1DV
      }))
      .filter((ev) => ev && ev.siteId && ev.plannedDate);

    const plannedMap = new Map();
    [...plannedByEpv, ...plannedByFiches].forEach((ev) => {
      plannedMap.set(String(ev.key), ev);
    });
    const plannedEvents = Array.from(plannedMap.values());
    const plannedEventsFiltered =
    techFilter === 'all'
      ? plannedEvents
      : plannedEvents.filter((ev) => normTechName(ev?.technician) === normTechName(techFilter));

    const contractOk = doneInMonth.filter((f) => f.isWithinContract === true);
    const contractOver = doneInMonth.filter((f) => f.isWithinContract === false);

    // Toute fiche réalisée solde son échéance planifiée, même si la réalisation
    // a eu lieu un autre mois (le "restant" du mois planifié est juste).
    const completedKeys = new Set(doneAll.map((f) => `${f.siteId}|${f.epvType || ''}|${f.plannedDate}`));
    const remainingEvents = plannedEventsFiltered.filter((ev) => !completedKeys.has(String(ev.key)));

    return { plannedEvents: plannedEventsFiltered, remainingEvents, doneByPlannedDate: doneInMonth, contractOk, contractOver };
  };

  const handleExportDashboardSummaryExcel = async () => {
    const ok = window.confirm(`Exporter le résumé Dashboard (${dashboardMonth}) en Excel ?`);
    if (!ok) return;
    const done = await runExport({
      label: 'Export Excel (dashboard résumé)…',
      fn: async () => {
        const { plannedEvents, remainingEvents, doneByPlannedDate, contractOk, contractOver } = computeDashboardData(dashboardMonth);
        exportXlsx({
          fileBaseName: `Dashboard_${dashboardMonth}_resume_${new Date().toISOString().slice(0, 10)}`,
          sheets: [
            {
              name: 'Résumé',
              rows: [
                { Section: 'Dans délai contractuel', Count: contractOk.length, Mois: dashboardMonth },
                { Section: 'Hors délai contractuel', Count: contractOver.length, Mois: dashboardMonth },
                { Section: 'Planifiées du mois', Count: plannedEvents.length, Mois: dashboardMonth },
                { Section: 'Restantes du mois', Count: remainingEvents.length, Mois: dashboardMonth },
                { Section: 'Effectuées du mois', Count: doneByPlannedDate.length, Mois: dashboardMonth }
              ]
            }
          ]
        });
      }
    });
    if (done) alert('✅ Export Excel généré.');
  };

  const handleExportDashboardDetailsExcel = async () => {
    const ok = window.confirm('Exporter ces détails Dashboard en Excel ?');
    if (!ok) return;
    const kind = String(dashboardDetails?.kind || '');
    const items = Array.isArray(dashboardDetails?.items) ? dashboardDetails.items : [];
    if (items.length === 0) return;

    const rows = (kind === 'contract_ok' || kind === 'contract_over' || kind === 'done')
      ? items.map((f) => ({
        Site: f.siteName,
        Ticket: f.ticketNumber,
        Technicien: f.technician,
        DateRéalisation: f.dateCompleted,
        DatePlanifiée: f.plannedDate,
        EPV: f.epvType,
        IntervalleHeures: f.intervalHours,
        Seuil: f.contractSeuil || 250,
        StatutContractuel: f.isWithinContract === true ? 'Dans délai' : f.isWithinContract === false ? 'Hors délai' : 'N/A'
      }))
      : items.map((ev) => ({
        Site: ev.siteName,
        Technicien: ev.technician,
        EPV: ev.epvType,
        DatePlanifiée: ev.plannedDate
      }));

    const done = await runExport({
      label: 'Export Excel (dashboard détails)…',
      fn: async () => {
        exportXlsx({
          fileBaseName: `Dashboard_${dashboardMonth}_${kind}_${new Date().toISOString().slice(0, 10)}`,
          sheets: [{ name: 'Détails', rows }]
        });
      }
    });
    if (done) alert('✅ Export Excel généré.');
  };

  const handleExportSelectedDayExcel = async () => {
    const ok = window.confirm('Exporter les détails de ce jour en Excel ?');
    if (!ok) return;
    const items = Array.isArray(selectedDayEvents) ? selectedDayEvents : [];
    if (items.length === 0) return;
    const rows = items.map((evt) => ({
      Date: evt.date,
      EPV: evt.type,
      Site: evt?.site?.nameSite || '',
      IdSite: evt?.site?.idSite || '',
      Technicien: evt?.site?.technician || ''
    }));
    const done = await runExport({
      label: 'Export Excel (calendrier jour)…',
      fn: async () => {
        exportXlsx({
          fileBaseName: `Calendrier_${selectedDate || 'jour'}_${new Date().toISOString().slice(0, 10)}`,
          sheets: [{ name: 'Jour', rows }]
        });
      }
    });
    if (done) alert('✅ Export Excel généré.');
  };

  const handleExportCalendarMonthExcel = async () => {
    const ok = window.confirm(`Exporter toutes les EPV du mois affiché en Excel ?`);
    if (!ok) return;
    const year = currentMonth?.getFullYear?.();
    const month = currentMonth?.getMonth?.();
    if (!Number.isFinite(year) || !Number.isFinite(month)) return;
    const yyyymm = `${year}-${String(month + 1).padStart(2, '0')}`;

    const doneMapForMonth = doneEpvBySiteIdByMonth.get(yyyymm) || new Map();

    const events = [];
    (Array.isArray(calendarFilteredSites) ? calendarFilteredSites : []).forEach((site) => {
      if (!site || site.retired) return;
      const pushIf = (type, date) => {
        if (!date) return;
        if (String(date).slice(0, 7) !== yyyymm) return;

        const sid = String(site?.id || '').trim();
        const done = sid ? doneMapForMonth.get(sid) : null;
        const doneDate = done ? String(done?.[String(type || '').trim().toUpperCase()] || '').slice(0, 10) : '';

        events.push({
          Date: date,
          EPV: type,
          Site: site.nameSite,
          IdSite: site.idSite,
          Technicien: site.technician,
          Statut: doneDate ? 'Effectuée' : 'En attente',
          DateEffectuee: doneDate || ''
        });
      };
      pushIf('EPV1', site.epv1);
      pushIf('EPV2', site.epv2);
      pushIf('EPV3', site.epv3);
    });

    const rows = events
      .slice()
      .sort((a, b) => {
        const d = String(a.Date || '').localeCompare(String(b.Date || ''));
        if (d !== 0) return d;
        const t = String(a.Technicien || '').localeCompare(String(b.Technicien || ''));
        if (t !== 0) return t;
        return String(a.Site || '').localeCompare(String(b.Site || ''));
      });

    const done = await runExport({
      label: 'Export Excel (calendrier mois)…',
      fn: async () => {
        exportXlsx({
          fileBaseName: `Calendrier_${yyyymm}_${new Date().toISOString().slice(0, 10)}`,
          sheets: [{ name: 'Mois', rows }]
        });
      }
    });
    if (done) alert('✅ Export Excel généré.');
  };

  const handleExportInterventionsExcel = async () => {
    const ok = window.confirm('Exporter la liste des interventions affichées en Excel ?');
    if (!ok) return;
    const siteById = new Map((Array.isArray(sites) ? sites : []).map((s) => [String(s.id), s]));
    const list = (Array.isArray(interventions) ? interventions : [])
      .slice()
      .sort((a, b) => String(a.plannedDate || '').localeCompare(String(b.plannedDate || '')));

    if (isAdmin) {
      const filtered = interventionsTechnicianUserId && interventionsTechnicianUserId !== 'all'
        ? list.filter((i) => String(i.technicianUserId || '') === String(interventionsTechnicianUserId))
        : list;
      const rows = filtered.map((it) => {
        const site = siteById.get(String(it.siteId)) || null;
        return {
          DatePlanifiée: it.plannedDate,
          EPV: it.epvType,
          Statut: it.status,
          Technicien: it.technicianName,
          Site: site?.nameSite || it.siteId,
          IdSite: site?.idSite || '',
          InterventionId: it.id
        };
      });
      const done = await runExport({
        label: 'Export Excel (interventions)…',
        fn: async () => {
          exportXlsx({
            fileBaseName: `Interventions_${interventionsMonth}_${interventionsStatus}_${interventionsTechnicianUserId}_${new Date().toISOString().slice(0, 10)}`,
            sheets: [{ name: 'Interventions', rows }]
          });
        }
      });
      if (done) alert('✅ Export Excel généré.');
      return;
    }

    if (isViewer) {
      const today = new Date().toISOString().slice(0, 10);
      const tomorrowD = new Date(today);
      tomorrowD.setDate(tomorrowD.getDate() + 1);
      const tomorrow = tomorrowD.toISOString().slice(0, 10);

      const todayItems = list.filter((i) => i.plannedDate === today && !isClosedInterventionStatus(i?.status));
      const tomorrowItems = list.filter((i) => i.plannedDate === tomorrow && !isClosedInterventionStatus(i?.status));

      const toRows = (items) => items.map((it) => {
        const site = siteById.get(String(it.siteId)) || null;
        return {
          DatePlanifiée: it.plannedDate,
          EPV: it.epvType,
          Statut: it.status,
          Technicien: it.technicianName,
          Site: site?.nameSite || it.siteId,
          IdSite: site?.idSite || '',
          InterventionId: it.id
        };
      });

      const done = await runExport({
        label: 'Export Excel (interventions)…',
        fn: async () => {
          exportXlsx({
            fileBaseName: `Interventions_${interventionsMonth}_${interventionsStatus}_viewer_${new Date().toISOString().slice(0, 10)}`,
            sheets: [
              { name: "Aujourd'hui", rows: toRows(todayItems) },
              { name: 'Demain', rows: toRows(tomorrowItems) },
              { name: 'Toutes', rows: toRows(list) }
            ]
          });
        }
      });
      if (done) alert('✅ Export Excel généré.');
    }
  };

  const getUpdatedSite = (site) => {
    const retiredRaw = site?.retired;
    const retired =
      retiredRaw === true ||
      retiredRaw === 1 ||
      retiredRaw === '1' ||
      String(retiredRaw || '').trim().toLowerCase() === 'true';
    const normYmd = (d) => {
      const s = String(d || '').slice(0, 10);
      return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : '';
    };
    const nhEstimated = calculateEstimatedNH(site.nh2A, site.dateA, site.regime);
    const diffEstimated = calculateDiffNHs(site.nh1DV, nhEstimated);
    const epvDates = calculateEPVDates(site.regime, site.dateA, site.nh1DV, nhEstimated, site?.seuil);

    const epv1 = normYmd(site?.epv1) || normYmd(epvDates?.epv1);
    const epv2 = normYmd(site?.epv2) || normYmd(epvDates?.epv2);
    const epv3 = normYmd(site?.epv3) || normYmd(epvDates?.epv3);

    return {
      ...site,
      retired,
      nhEstimated,
      diffEstimated,
      epv1,
      epv2,
      epv3,
      daysUntilEPV1: getDaysUntil(epv1)
    };
  };

  const currentCampaignMonth = useMemo(() => {
    try {
      const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Africa/Brazzaville',
        year: 'numeric',
        month: '2-digit'
      }).formatToParts(new Date());
      const y = parts.find((p) => p.type === 'year')?.value;
      const m = parts.find((p) => p.type === 'month')?.value;
      return y && m ? `${y}-${m}` : new Date().toISOString().slice(0, 7);
    } catch {
      return new Date().toISOString().slice(0, 7);
    }
  }, []);

  // --- Helper: extract campaign month from a fiche ---
  const toCampaignMonth = (f) => {
    const dc = f?.dateCompleted ? String(f.dateCompleted).slice(0, 10) : '';
    const dg = f?.dateGenerated ? String(f.dateGenerated).slice(0, 10) : '';
    const d = dc || dg;
    return d ? String(d).slice(0, 7) : '';
  };

  // --- Count-based completed fiches per site for current month ---
  const completedFichesBySiteId = useMemo(() => {
    const map = new Map();
    const list = Array.isArray(ficheHistory) ? ficheHistory : [];

    for (const f of list) {
      if (!f) continue;
      if (String(f?.status || '').trim() !== 'Effectuée') continue;
      if (toCampaignMonth(f) !== currentCampaignMonth) continue;

      const siteId = String(f?.siteId || '').trim();
      if (!siteId) continue;

      const dc = f?.dateCompleted ? String(f.dateCompleted).slice(0, 10) : '';
      const dg = f?.dateGenerated ? String(f.dateGenerated).slice(0, 10) : '';
      const doneAt = (dc || dg).slice(0, 10);
      if (!doneAt) continue;

      const arr = map.get(siteId) || [];
      arr.push({ ...f, _doneAt: doneAt });
      map.set(siteId, arr);
    }

    // Sort each site's fiches chronologically
    for (const [siteId, arr] of map) {
      arr.sort((a, b) => new Date(a._doneAt) - new Date(b._doneAt));
    }

    return map;
  }, [ficheHistory, currentCampaignMonth]);

  // --- Backward-compat: build doneEpvBySiteId from completedFichesBySiteId ---
  // Some downstream components (DashboardKpiGrid, calendar, etc.) still expect the old format.
  // Mapping SÉMANTIQUE : la fiche masque son vrai epvType (pas sa position) — sinon une
  // fiche EPV3 effectuée masquait l'événement EPV1 (omission). Les fiches sans type
  // (legacy) remplissent les premiers slots vides dans l'ordre chronologique.
  const fillDoneEpvRec = (fiches) => {
    const rec = { EPV1: '', EPV2: '', EPV3: '' };
    const untyped = [];
    for (const f of fiches) {
      const t = String(f?.epvType || '').trim().toUpperCase();
      if (t === 'EPV1' || t === 'EPV2' || t === 'EPV3') {
        rec[t] = f._doneAt; // fiches triées chrono → la plus récente gagne
      } else {
        untyped.push(f);
      }
    }
    for (const f of untyped) {
      const slot = ['EPV1', 'EPV2', 'EPV3'].find((k) => !rec[k]);
      if (!slot) break;
      rec[slot] = f._doneAt;
    }
    return rec;
  };

  const doneEpvBySiteId = useMemo(() => {
    const map = new Map();
    for (const [siteId, fiches] of completedFichesBySiteId) {
      map.set(siteId, fillDoneEpvRec(fiches));
    }
    return map;
  }, [completedFichesBySiteId]);

  const doneEpvBySiteIdByMonth = useMemo(() => {
    const byMonth = new Map();
    const list = Array.isArray(ficheHistory) ? ficheHistory : [];

    for (const f of list) {
      if (!f) continue;
      if (String(f?.status || '').trim() !== 'Effectuée') continue;

      const siteId = String(f?.siteId || '').trim();
      if (!siteId) continue;

      const dc = f?.dateCompleted ? String(f.dateCompleted).slice(0, 10) : '';
      const dg = f?.dateGenerated ? String(f.dateGenerated).slice(0, 10) : '';
      const doneAt = (dc || dg).slice(0, 10);
      if (!doneAt) continue;

      const month = String(doneAt).slice(0, 7);
      if (!month) continue;

      // Collect all completed fiches per site per month
      const monthMap = byMonth.get(month) || new Map();
      const arr = monthMap.get(siteId) || [];
      arr.push({ ...f, _doneAt: doneAt });
      monthMap.set(siteId, arr);
      byMonth.set(month, monthMap);
    }

    // Sort and convert to backward-compat format
    const result = new Map();
    for (const [month, monthMap] of byMonth) {
      const convertedMap = new Map();
      for (const [siteId, arr] of monthMap) {
        arr.sort((a, b) => new Date(a._doneAt) - new Date(b._doneAt));
        convertedMap.set(siteId, fillDoneEpvRec(arr));
      }
      result.set(month, convertedMap);
    }

    return result;
  }, [ficheHistory]);

  // --- Dynamic passage builder ---
  // Builds an ordered list of passages for a site:
  //   - Completed entries keyed by their REAL epvType (fiche.epv_type)
  //   - Pending entries = slots EPV1/2/3 non effectués (dates recalculées)
  const getSitePassages = (site, epvDates) => {
    const sid = String(site?.id || '').trim();
    const completedFiches = completedFichesBySiteId.get(sid) || [];

    const allPassages = [];
    const doneTypes = new Set();

    // 1) Completed passages — type réel de la fiche (fallback positionnel legacy)
    completedFiches.forEach((f, i) => {
      const t = String(f?.epvType || '').trim().toUpperCase();
      const type = t === 'EPV1' || t === 'EPV2' || t === 'EPV3' ? t : `EPV${i + 1}`;
      doneTypes.add(type);
      const doneAt = f._doneAt;
      allPassages.push({
        type,
        date: doneAt,
        done: true,
        doneDate: doneAt,
        ticketNumber: f.ticketNumber || ''
      });
    });

    // 2) Pending passages — les dates epv1/2/3 calculées sont les 3 PROCHAINES
    // vidanges depuis la baseline courante. Après un passage effectué, la
    // séquence se décale : les types non faits reçoivent les dates dans
    // l'ordre (epv1 = vraie prochaine date), pas la date de leur propre
    // index — sinon un site dont la vidange est déjà due paraît à jour.
    const pendingTypes = ['EPV1', 'EPV2', 'EPV3'].filter((t) => !doneTypes.has(t));
    const pendingDates = [epvDates?.epv1, epvDates?.epv2, epvDates?.epv3];
    pendingTypes.forEach((type, i) => {
      const date = pendingDates[i];
      if (date && date !== 'N/A') {
        allPassages.push({ type, date, done: false });
      }
    });

    return allPassages;
  };

  // --- Simplified next-pending helpers using dynamic passages ---
  const getNextPendingEpvForSite = (site) => {
    const epvDates = { epv1: site?.epv1, epv2: site?.epv2, epv3: site?.epv3 };
    const passages = getSitePassages(site, epvDates);
    const nextPending = passages.find(p => !p.done) || null;
    return nextPending
      ? { epvType: nextPending.type, plannedDate: String(nextPending.date).slice(0, 10) }
      : { epvType: '', plannedDate: '' };
  };

  const getNextPendingEpvForSiteRecalculated = (site) => {
    const epvDates = calculateEPVDates(site.regime, site.dateA, site.nh1DV, site.nhEstimated, site?.seuil);
    const passages = getSitePassages(site, epvDates);
    const nextPending = passages.find(p => !p.done) || null;
    return nextPending
      ? { epvType: nextPending.type, plannedDate: String(nextPending.date).slice(0, 10) }
      : { epvType: '', plannedDate: '' };
  };

  const urgentSitesAll = useMemo(() => {
    const list = Array.isArray(sites) ? sites : [];

    return list
      .map(getUpdatedSite)
      .map((site) => {
        const next = getNextPendingEpvForSite(site);
        const days = getDaysUntil(next?.plannedDate);
        return {
          ...site,
          nextPendingEpvType: next?.epvType || '',
          nextPendingEpvDate: next?.plannedDate || '',
          daysUntilNextPendingEpv: days
        };
      })
      .filter((site) => !site?.retired)
      .filter((site) => {
        const days = site?.daysUntilNextPendingEpv;
        return days !== null && days <= 3;
      })
      .sort((a, b) => Number(a?.daysUntilNextPendingEpv ?? 999999) - Number(b?.daysUntilNextPendingEpv ?? 999999));
  }, [sites, getUpdatedSite, doneEpvBySiteId]);

  const urgentSites = useMemo(() => {
    const list = Array.isArray(urgentSitesAll) ? urgentSitesAll : [];

    // Technicien: on garde seulement sa zone
    if (isTechnician && authZone) {
      return list.filter((s) => String(s?.zone || '').trim() === String(authZone).trim());
    }

    const afterZone = (() => {
      if (managerZoneLock) return list.filter((s) => String(s?.zone || '').trim() === managerZoneLock);
      if (!showZoneFilter) return list;
      const z = String(dashboardZone || 'ALL');
      if (!z || z === 'ALL') return list;
      return list.filter((s) => String(s?.zone || '').trim() === z);
    })();

    const afterTechnician = afterZone.filter((s) => {
      if (!filterTechnician || filterTechnician === 'all') return true;
      return normTechName(s?.technician) === normTechName(filterTechnician);
    });

    const afterSite = afterTechnician.filter((s) => {
      if (!filterSite || filterSite === 'all') return true;
      return String(s?.id || '') === String(filterSite);
    });

    // Viewer: zone filtrée
    if (isViewer && dashboardZone && dashboardZone !== 'ALL') {
      return afterSite.filter((s) => String(s?.zone || '').trim() === String(dashboardZone).trim());
    }

    return afterSite;
  }, [urgentSitesAll, isTechnician, isManager, authZone, showZoneFilter, dashboardZone, filterTechnician, filterSite, isViewer, managerZoneLock]);

  const urgentRetiredMonthsQuery = useMemo(() => {
    if (!(isAdmin || isAnyManager || isViewer || isTechnician || isWarehouse)) return '';
    const list = Array.isArray(urgentSites) ? urgentSites : [];

    const lateSites = list.filter((s) => {
      const d = s?.daysUntilNextPendingEpv ?? getDaysUntil(s?.nextPendingEpvDate);
      return d !== null && d < 0;
    });

    if (lateSites.length === 0) return '';

    const siteCodes = Array.from(
      new Set(
        lateSites
          .map((s) =>
            String(s?.idSite || '')
              .replace(/[\u200B-\u200D\uFEFF]/g, '')
              .replace(/\u00A0/g, ' ')
              .trim()
              .toUpperCase()
              .replace(/\s+/g, '')
          )
          .filter(Boolean)
      )
    ).sort();

    if (siteCodes.length === 0) return '';

    const qs = new URLSearchParams();
    qs.set('siteCodes', siteCodes.join(','));
    qs.set('maxMonths', '18');
    return qs.toString();
  }, [urgentSites, isAdmin, isAnyManager, isViewer, isTechnician, isWarehouse]);

  useEffect(() => {
    if (!urgentRetiredMonthsQuery) {
      setUrgentRetiredMonthsMap({});
      return;
    }

    let cancelled = false;

    (async () => {
      try {
        setUrgentRetiredMonthsLoading(true);

        const data = await apiFetchJson(`/api/pm/retired-months?${urgentRetiredMonthsQuery}`, { method: 'GET' });
        const items = Array.isArray(data?.items) ? data.items : [];

        // Map par clé "ZONE|CODE" pour supporter superadmin multi-zone
        const nextMap = {};
        for (const it of items) {
          const z = String(it?.zone || '')
            .trim()
            .toUpperCase()
            .replace(/\s*\/\s*/g, '/')
            .replace(/\s+/g, ' ');

          const c = String(it?.siteCode || '')
            .replace(/[\u200B-\u200D\uFEFF]/g, '')
            .replace(/\u00A0/g, ' ')
            .trim()
            .toUpperCase()
            .replace(/\s+/g, '');
          const months = Array.isArray(it?.retiredMonths) ? it.retiredMonths : [];
          if (!z || !c || months.length === 0) continue;
          nextMap[`${z}|${c}`] = months;
        }

        if (!cancelled) setUrgentRetiredMonthsMap(nextMap);
      } catch {
        if (!cancelled) setUrgentRetiredMonthsMap({});
      } finally {
        if (!cancelled) setUrgentRetiredMonthsLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [urgentRetiredMonthsQuery]);

  const activeFiche = useMemo(() => {
    const id = ficheContext?.ficheId ? String(ficheContext.ficheId) : '';
    if (!id) return null;

    const list = Array.isArray(ficheHistory) ? ficheHistory : [];
    return list.find((f) => String(f?.id || '') === id) || null;
  }, [ficheContext?.ficheId, ficheHistory]);

  const technicians = ['all', ...new Set(
    sites
      .filter((s) => !managerZoneLock || String(s?.zone || '').trim() === managerZoneLock)
      .map(s => String(s?.technician || '').trim())
      .filter(Boolean)
  )];
  const getUrgencyCategory = (daysUntil, retired) => {
    if (retired) return null;
    if (daysUntil === null || daysUntil === undefined) return null;
    if (daysUntil < 0 || daysUntil <= 3) return 'red';
    if (daysUntil <= 7) return 'orange';
    return 'green';
  };

  const isVidangeOver3Months = (dateDV) => {
    const dv = String(dateDV || '').slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dv)) return false;
    const now = new Date();
    const dvYear = Number(dv.slice(0, 4));
    const dvMonth = Number(dv.slice(5, 7));
    const nowYear = now.getFullYear();
    const nowMonth = now.getMonth() + 1;
    const monthDiff = (nowYear - dvYear) * 12 + (nowMonth - dvMonth);
    return monthDiff >= 3;
  };

  const sitesMapById = useMemo(() => {
    const m = new Map();
    for (const s of sites) {
      if (s?.id) m.set(String(s.id), s);
    }
    return m;
  }, [sites]);

  const pmInfoBySiteCode = useMemo(() => {
    const items = Array.isArray(pmSitesItems) ? pmSitesItems : [];
    const map = new Map();

    const normCode = (v) => String(v || '').trim().toUpperCase().replace(/\s+/g, '');
    const matchesType = (it) => {
      const t = String(it?.maintenanceType || '').trim().toUpperCase();
      return t === 'FULLPMWO';
    };

    for (const it of items) {
      if (!it) continue;
      if (!matchesType(it)) continue;
      const code = normCode(it?.siteCode || it?.siteId || '');
      if (!code) continue;
      const scheduled = it?.scheduledWoDate ? String(it.scheduledWoDate).slice(0, 10) : '';
      if (!scheduled) continue;

      const prev = map.get(code);
      if (!prev || String(scheduled).localeCompare(String(prev?.scheduled || '')) < 0) {
        map.set(code, {
          scheduled,
          state: it?.state ? String(it.state).trim() : '',
          maintenanceType: it?.maintenanceType ? String(it.maintenanceType).trim() : ''
        });
      }
    }

    return map;
  }, [pmSitesItems]);

  const filteredSites = sites
    .map(getUpdatedSite)
    .filter((site) => filterTechnician === 'all' || normTechName(site.technician) === normTechName(filterTechnician))
    .filter((site) => filterSite === 'all' || String(site?.id || '') === String(filterSite))
    .filter((site) => {
      if (managerZoneLock) return String(site?.zone || '').trim() === managerZoneLock;
      if (!showZoneFilter) return true;
      const z = String(dashboardZone || 'ALL');
      if (!z || z === 'ALL') return true;
      return String(site?.zone || '').trim() === z;
    })
    .filter((site) => {
      if (!filterUrgency || filterUrgency.length === 0) return true;
      if (site.retired) return false;
      const next = getNextPendingEpvForSiteRecalculated(site);
      const daysUntil = getDaysUntil(next?.plannedDate);
      const cat = getUrgencyCategory(daysUntil, site.retired);
      if (!cat) return true;
      return filterUrgency.includes(cat);
    })
    .filter((site) => {
      if (!filterPmDate) return true;
      const code = String(site?.idSite || '').trim().toUpperCase().replace(/\s+/g, '');
      const pmInfo = code ? pmInfoBySiteCode.get(code) : null;
      const pmDate = pmInfo?.scheduled ? String(pmInfo.scheduled).slice(0, 10) : '';
      return pmDate === filterPmDate;
    });

  const sortedSites = useMemo(() => {
    const list = Array.isArray(filteredSites) ? [...filteredSites] : [];
    const normCode = (v) => String(v || '').trim().toUpperCase().replace(/\s+/g, '');
    const dateOf = (site) => {
      const code = normCode(site?.idSite || '');
      const info = code ? pmInfoBySiteCode.get(code) : null;
      return info?.scheduled ? String(info.scheduled) : '';
    };

    list.sort((a, b) => {
      const da = dateOf(a);
      const db = dateOf(b);
      if (da && db) return da.localeCompare(db);
      if (da) return -1;
      if (db) return 1;
      return String(a?.nameSite || '').localeCompare(String(b?.nameSite || ''));
    });

    return list;
  }, [filteredSites, pmInfoBySiteCode]);

    const footerZoneActive =
      managerZoneLock || (showZoneFilter && dashboardZone && dashboardZone !== 'ALL' ? String(dashboardZone) : '');

    const totalSitesFooterCount = isTechnician
      ? filteredSites.length
      : footerZoneActive
        ? sites.filter((s) => String(s?.zone || '').trim() === footerZoneActive).length
        : sites.length;

    const retiredSitesCountFooterBase = isTechnician ? filteredSites : sites;

    const retiredSitesCountFooter = (Array.isArray(retiredSitesCountFooterBase) ? retiredSitesCountFooterBase : [])
      .filter((s) => s && s.retired)
      .filter((s) => !footerZoneActive || String(s?.zone || '').trim() === footerZoneActive)
      .length;

  const calendarTechnicianName = (() => {
    const techId = String(calendarSendTechUserId || '').trim();
    if (!techId) return '';
    const tech = (Array.isArray(users) ? users : []).find((u) => u && String(u.id) === techId) || null;
    return String(tech?.technicianName || '').trim();
  })();

  const calendarMonthKey = yyyyMmFromDate(currentMonth);
  const calendarPrevMonthKey = (() => {
    const raw = String(calendarMonthKey || '').trim();
    const m = raw.match(/^(\d{4})-(\d{2})$/);
    if (!m) return '';
    const y = Number(m[1]);
    const mm = Number(m[2]);
    if (!Number.isFinite(y) || !Number.isFinite(mm) || mm < 1 || mm > 12) return '';
    const prevY = mm === 1 ? y - 1 : y;
    const prevM = mm === 1 ? 12 : mm - 1;
    return `${prevY}-${String(prevM).padStart(2, '0')}`;
  })();

  const calendarPrevMonthRetiredSiteIds = (() => {
    try {
      if (!calendarPrevMonthKey) return new Set();
      const raw = localStorage.getItem(`retired_sites_snapshot:${calendarPrevMonthKey}`);
      const arr = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(arr)) return new Set();
      return new Set(arr.map((v) => String(v)).filter(Boolean));
    } catch {
      return new Set();
    }
  })();

  const interventionsPrevMonthKey = (() => {
    const raw = String(interventionsMonth || '').trim();
    const m = raw.match(/^(\d{4})-(\d{2})$/);
    if (!m) return '';
    const y = Number(m[1]);
    const mm = Number(m[2]);
    if (!Number.isFinite(y) || !Number.isFinite(mm) || mm < 1 || mm > 12) return '';
    const py = mm === 1 ? y - 1 : y;
    const pm = mm === 1 ? 12 : mm - 1;
    return `${py}-${String(pm).padStart(2, '0')}`;
  })();

  const interventionsPrevMonthRetiredSiteIds = (() => {
    try {
      if (!interventionsPrevMonthKey) return new Set();
      const raw = localStorage.getItem(`retired_sites_snapshot:${interventionsPrevMonthKey}`);
      const arr = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(arr)) return new Set();
      return new Set(arr.map((v) => String(v)).filter(Boolean));
    } catch {
      return new Set();
    }
  })();

  useEffect(() => {
    if (!showCalendar) return;
    try {
      const retiredIds = (Array.isArray(sites) ? sites : [])
        .map(getUpdatedSite)
        .filter((s) => s && s.retired)
        .map((s) => String(s.id))
        .filter(Boolean);
      localStorage.setItem(`retired_sites_snapshot:${calendarMonthKey}`, JSON.stringify(retiredIds));
    } catch {
      // ignore
    }
  }, [showCalendar, calendarMonthKey, sites]);

  const calendarYear = (() => {
    try {
      return currentMonth?.getFullYear ? Number(currentMonth.getFullYear()) : new Date().getFullYear();
    } catch {
      return new Date().getFullYear();
    }
  })();

  useEffect(() => {
    if (!showCalendar) return;
    (async () => {
      try {
        const years = new Set([calendarYear]);
        const mm = String(techCalendarMonth || '').trim().match(/^(\d{4})-(\d{2})$/);
        if (mm) {
          const y = Number(mm[1]);
          if (Number.isFinite(y) && y >= 1970) years.add(y);
        }
        await loadCalendarHolidays(Array.from(years));
      } catch {}
    })();
  }, [showCalendar, calendarYear, techCalendarMonth]);

  const calendarFilteredSites = sites
    .map(getUpdatedSite)
    .filter((site) => {
      if (managerZoneLock && String(site?.zone || '').trim() !== managerZoneLock) return false;
      if (!managerZoneLock && showZoneFilter) {
        const z = String(calendarZone || 'ALL');
        if (z && z !== 'ALL' && String(site?.zone || '').trim() !== z) return false;
      }
      if (!calendarTechnicianName) return true;
      return String(site.technician || '').trim() === calendarTechnicianName;
    });

  const interventionsByKey = new Map(
    (Array.isArray(interventions) ? interventions : []).filter(Boolean).map((i) => [getInterventionKey(i.siteId, i.plannedDate, i.epvType), i])
  );

  const calendarHolidaySet = useMemo(() => {
    const out = new Set();

    const fixedMmDd = ['01-01', '05-01', '06-10', '08-15', '11-01', '11-28', '12-25'];

    const getEasterSunday = (year) => {
      const a = year % 19;
      const b = Math.floor(year / 100);
      const c = year % 100;
      const d = Math.floor(b / 4);
      const e = b % 4;
      const f = Math.floor((b + 8) / 25);
      const g = Math.floor((b - f + 1) / 3);
      const h = (19 * a + b - d - g + 15) % 30;
      const i = Math.floor(c / 4);
      const k = c % 4;
      const l = (32 + 2 * e + 2 * i - h - k) % 7;
      const m = Math.floor((a + 11 * h + 22 * l) / 451);
      const month = Math.floor((h + l - 7 * m + 114) / 31);
      const day = ((h + l - 7 * m + 114) % 31) + 1;
      return new Date(Date.UTC(year, month - 1, day));
    };

    const ymdFromUtcDate = (d) => new Date(d.getTime()).toISOString().slice(0, 10);

    const addYear = (year) => {
      const y = Number(year);
      if (!Number.isFinite(y) || y < 1970) return;
      for (const mmdd of fixedMmDd) out.add(`${String(y)}-${mmdd}`);

      const easterSunday = getEasterSunday(y);
      const easterMonday = new Date(easterSunday.getTime());
      easterMonday.setUTCDate(easterMonday.getUTCDate() + 1);
      const ascension = new Date(easterSunday.getTime());
      ascension.setUTCDate(ascension.getUTCDate() + 39);
      const pentecostMonday = new Date(easterSunday.getTime());
      pentecostMonday.setUTCDate(pentecostMonday.getUTCDate() + 50);

      out.add(ymdFromUtcDate(easterMonday));
      out.add(ymdFromUtcDate(ascension));
      out.add(ymdFromUtcDate(pentecostMonday));
    };

    const years = new Set();
    years.add(calendarYear);
    const mm = String(techCalendarMonth || '').trim().match(/^(\d{4})-(\d{2})$/);
    if (mm) {
      const y = Number(mm[1]);
      if (Number.isFinite(y) && y >= 1970) years.add(y);
    }

    const arr = Array.isArray(calendarHolidays) ? calendarHolidays : [];
    for (const h of arr) {
      const d = String(h?.dateYmd || '').slice(0, 10);
      if (/^\d{4}-\d{2}-\d{2}$/.test(d)) {
        out.add(d);
        const y = Number(d.slice(0, 4));
        if (Number.isFinite(y) && y >= 1970) years.add(y);
      }
    }

    const yearsArr = Array.from(years);
    const minYear = yearsArr.length ? Math.min(...yearsArr) : calendarYear;
    const maxYear = yearsArr.length ? Math.max(...yearsArr) : calendarYear;
    for (let y = minYear - 1; y <= maxYear + 1; y += 1) addYear(y);

    return out;
  }, [calendarHolidays, calendarYear, techCalendarMonth]);

  const ymdShiftForWorkdays = (ymd, opts) => {
    const v = String(ymd || '').slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return '';

    const fixedHolidaysMmDd = new Set(['01-01', '05-01', '06-10', '08-15', '11-01', '11-28', '12-25']);

    const getEasterSunday = (year) => {
      const a = year % 19;
      const b = Math.floor(year / 100);
      const c = year % 100;
      const d = Math.floor(b / 4);
      const e = b % 4;
      const f = Math.floor((b + 8) / 25);
      const g = Math.floor((b - f + 1) / 3);
      const h = (19 * a + b - d - g + 15) % 30;
      const i = Math.floor(c / 4);
      const k = c % 4;
      const l = (32 + 2 * e + 2 * i - h - k) % 7;
      const m = Math.floor((a + 11 * h + 22 * l) / 451);
      const month = Math.floor((h + l - 7 * m + 114) / 31);
      const day = ((h + l - 7 * m + 114) % 31) + 1;
      return new Date(Date.UTC(year, month - 1, day));
    };

    const ymdFromUtcDate = (d) => {
      return new Date(d.getTime()).toISOString().slice(0, 10);
    };

    const isHolidayYmd = (ymdStr) => {
      const d0 = String(ymdStr).slice(0, 10);
      if (calendarHolidaySet && calendarHolidaySet.has(d0)) return true;
      const mmdd = String(ymdStr).slice(5, 10);
      if (fixedHolidaysMmDd.has(mmdd)) return true;

      const year = Number(String(ymdStr).slice(0, 4));
      if (!Number.isFinite(year) || year < 1970) return false;
      const easterSunday = getEasterSunday(year);
      const easterMonday = new Date(easterSunday.getTime());
      easterMonday.setUTCDate(easterMonday.getUTCDate() + 1);
      const ascension = new Date(easterSunday.getTime());
      ascension.setUTCDate(ascension.getUTCDate() + 39);
      const pentecostMonday = new Date(easterSunday.getTime());
      pentecostMonday.setUTCDate(pentecostMonday.getUTCDate() + 50);

      const s = String(ymdStr);
      return s === ymdFromUtcDate(easterMonday) || s === ymdFromUtcDate(ascension) || s === ymdFromUtcDate(pentecostMonday);
    };

    const ymdAddDaysUtc = (ymdStr, days) => {
      const src = String(ymdStr).slice(0, 10);
      const yy = Number(src.slice(0, 4));
      const mm = Number(src.slice(5, 7));
      const dd = Number(src.slice(8, 10));
      const d = new Date(Date.UTC(yy, mm - 1, dd));
      d.setUTCDate(d.getUTCDate() + Number(days || 0));
      return d.toISOString().slice(0, 10);
    };

    const isNonWorkingYmd = (ymdStr) => {
      const d = new Date(`${String(ymdStr).slice(0, 10)}T00:00:00Z`);
      const dow = d.getUTCDay();
      return dow === 0 || dow === 6 || isHolidayYmd(String(ymdStr).slice(0, 10));
    };

    if (!isNonWorkingYmd(v)) return '';

    const originDow = new Date(`${v}T00:00:00Z`).getUTCDay();

    const findPrevWorkday = (fromYmd) => {
      let cur = String(fromYmd).slice(0, 10);
      for (let i = 0; i < 15; i += 1) {
        cur = ymdAddDaysUtc(cur, -1);
        if (!isNonWorkingYmd(cur)) return cur;
      }
      return '';
    };

    const findNextWorkday = (fromYmd) => {
      let cur = String(fromYmd).slice(0, 10);
      for (let i = 0; i < 15; i += 1) {
        cur = ymdAddDaysUtc(cur, 1);
        if (!isNonWorkingYmd(cur)) return cur;
      }
      return '';
    };

    // Règle explicite week-end: plus proche
    if (originDow === 6) {
      const prev = findPrevWorkday(v);
      return prev && prev !== v ? prev : '';
    }
    if (originDow === 0) {
      const next = findNextWorkday(v);
      return next && next !== v ? next : '';
    }

    // Jour férié sur jour ouvré: choisir le plus proche
    const prev = findPrevWorkday(v);
    const next = findNextWorkday(v);
    if (!prev && !next) return '';
    if (!prev) return next !== v ? next : '';
    if (!next) return prev !== v ? prev : '';

    const prefer = String(opts?.prefer || 'before').toLowerCase();
    if (prefer === 'after' || prefer === 'next') return next !== v ? next : '';
    return prev !== v ? prev : '';
  };

  const getEventsForDay = (dateStr) => {
    if (!dateStr) return [];
    const events = [];

    const month = String(dateStr).slice(0, 7);
    const doneMapForMonth = doneEpvBySiteIdByMonth.get(month) || new Map();

    calendarFilteredSites.forEach((site) => {
      if (site.retired) return;

      const wasRetiredPrevMonth = calendarPrevMonthRetiredSiteIds.has(String(site.id));

      const add = (type, rawDate) => {
        const src = String(rawDate || '').slice(0, 10);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(src)) return;
        const shifted = ymdShiftForWorkdays(src);
        const planned = shifted || src;
        if (planned !== String(dateStr)) return;
        const intervention =
          interventionsByKey.get(getInterventionKey(site.id, planned, type)) ||
          interventionsByKey.get(getInterventionKey(site.id, src, type)) ||
          null;

        const sid = String(site?.id || '').trim();
        const done = sid ? doneMapForMonth.get(sid) : null;
        const doneDate = done ? String(done?.[String(type || '').trim().toUpperCase()] || '').slice(0, 10) : '';

        events.push({ site, type, date: planned, originalDate: src, intervention, wasRetiredPrevMonth, doneDate });
      };

      add('EPV1', site.epv1);
      add('EPV2', site.epv2);
      add('EPV3', site.epv3);
    });

    return events;
  };

  useEffect(() => {
    if (!showCalendar) return;
    if (authUser?.role !== 'admin') return;
    (async () => {
      try {
        await refreshUsers();
      } catch (e) {
        // ignore
      }
    })();
  }, [showCalendar, authUser?.role]);

  useEffect(() => {
    if (!showCalendar) return;
    if (authUser?.role !== 'admin') return;
    (async () => {
      try {
        const m = yyyyMmFromDate(currentMonth);
        await loadInterventions(m, 'all', 'all');
      } catch (e) {
        // ignore
      }
    })();
  }, [showCalendar, authUser?.role, currentMonth]);

  useEffect(() => {
    if (DISABLE_PRESENCE_FEATURE) return;
    if (!authUser?.email) return;
    (async () => {
      try {
        await pingPresence(getCurrentActivityLabel());
      } catch {
        // ignore
      }
    })();
  }, [DISABLE_PRESENCE_FEATURE, authUser?.email]);

  useEffect(() => {
    if (!showPresenceModal) return;

    const refresh = async () => {
      try {
        const data = await apiFetchJson('/api/presence', { method: 'GET' });
        const list = Array.isArray(data?.sessions) ? data.sessions : [];
        setPresenceSessions(list);
      } catch (e) {
        setPresenceSessions([]);
      }
    };

    refresh();
    return () => {};
  }, [showPresenceModal]);

  const loadAuditLogs = async () => {
    if (!isAdmin && !isManager) return;
    setAuditBusy(true);
    setAuditError('');
    try {
      const qs = new URLSearchParams();
      if (auditUserId) qs.set('userId', auditUserId);
      if (auditFrom) qs.set('from', auditFrom);
      if (auditTo) qs.set('to', auditTo);
      if (auditQuery) qs.set('q', auditQuery);
      qs.set('limit', '1000');

      const data = await apiFetchJson(`/api/audit?${qs.toString()}`, { method: 'GET' });
      setAuditLogs(Array.isArray(data?.logs) ? data.logs : []);
    } catch (e) {
      setAuditLogs([]);
      setAuditError(e?.message || 'Erreur serveur.');
    } finally {
      setAuditBusy(false);
    }
  };

  useEffect(() => {
    if (!showPresenceModal) return;
    if (!isAdmin && !isManager) return;
    if (presenceTab !== 'history') return;
    if (auditBusy) return;
    if (Array.isArray(auditLogs) && auditLogs.length > 0) return;

    (async () => {
      try {
        await loadAuditLogs();
      } catch {
        // ignore
      }
    })();
  }, [showPresenceModal, presenceTab, isAdmin, isManager, auditBusy, auditLogs]);

  const handleExportAuditExcel = async () => {
    const rows = (Array.isArray(auditLogs) ? auditLogs : []).map((l) => ({
      Date: l?.createdAt || '',
      Email: l?.email || '',
      Role: l?.role || '',
      Action: l?.action || '',
      Method: l?.method || '',
      Path: l?.path || '',
      Status: l?.status ?? '',
      IP: l?.ip || '',
      "User-Agent": l?.userAgent || '',
      Metadata: l?.metadata ? JSON.stringify(l.metadata) : ''
    }));

    const done = await runExport({
      label: 'Export Excel (audit)…',
      fn: async () => {
        exportXlsx({
          fileBaseName: `Audit_${new Date().toISOString().slice(0, 10)}`,
          sheets: [{ name: 'Audit', rows }]
        });
      }
    });
    if (done) alert('✅ Export Excel généré.');
  };

  const resetUserForm = () => {
    setUserFormId(null);
    setUserForm({ email: '', role: 'viewer', zone: 'BZV/POOL', technicianName: '', password: '' });
    setUserFormError('');
  };

  const handleEditUser = (u) => {
    if (!u) return;
    setUserFormId(String(u.id || ''));
    setUserForm({
      email: String(u.email || ''),
      role: String(u.role || 'viewer'),
      zone: String(u.zone || 'BZV/POOL'),
      technicianName: String(u.technicianName || ''),
      password: ''
    });
    setUserFormError('');
  };

  const handleDeleteUser = async (u) => {
    try {
      if (!u?.id) return;
      const ok = window.confirm(`Confirmer la suppression de l'utilisateur ${String(u.email || '')} ?`);
      if (!ok) return;
      await runOp(`Suppression de l'utilisateur ${String(u.email || '')}…`, async () => {
        await apiFetchJson(`/api/users/${String(u.id)}`, { method: 'DELETE' });
        await refreshUsers();
      });
      resetUserForm();
      alert('✅ Utilisateur supprimé.');
    } catch (e) {
      alert(e?.message || 'Erreur serveur.');
    }
  };

  const handleSaveUser = async () => {
    try {
      if (!isAdmin) return;
      const email = String(userForm?.email || '').trim();
      const role = String(userForm?.role || 'viewer').trim();
      const zone = String(userForm?.zone || '').trim();
      const technicianName = String(userForm?.technicianName || '').trim();
      const password = String(userForm?.password || '');

      setUserFormError('');
      if (!email) {
        setUserFormError('Email requis.');
        return;
      }
      if (!zone) {
        setUserFormError('Zone requise.');
        return;
      }

      if (userFormId) {
        await runOp(`Mise à jour de l'utilisateur ${email}…`, async () => {
          await apiFetchJson(`/api/users/${String(userFormId)}`, {
            method: 'PATCH',
            body: JSON.stringify({ email, role, zone, technicianName })
          });
          if (password) {
            await apiFetchJson(`/api/users/${String(userFormId)}`, {
              method: 'POST',
              body: JSON.stringify({ password })
            });
          }
          await refreshUsers();
        });
        resetUserForm();
        alert('✅ Utilisateur mis à jour.');
        return;
      }

      if (!password) {
        setUserFormError('Mot de passe requis.');
        return;
      }

      await runOp(`Création de l'utilisateur ${email}…`, async () => {
        await apiFetchJson('/api/users', {
          method: 'POST',
          body: JSON.stringify({ email, role, zone, technicianName, password })
        });
        await refreshUsers();
      });
      resetUserForm();
      alert('✅ Utilisateur créé.');
    } catch (e) {
      const msg = String(e?.message || 'Erreur serveur.');
      setUserFormError(msg);
    }
  };

  const technicianUnseenSentCount = isTechnician
    ? (Array.isArray(interventions) ? interventions : []).filter(
        (i) =>
          i &&
          i.status === 'sent' &&
          i.sentAt &&
          String(i.sentAt) > String(technicianSeenSentAt || '')
      ).length
    : 0;
  const technicianTasksCount = useMemo(() => {
    if (!isTechnician) return { total: 0, remaining: 0 };

    const month = String(interventionsMonth || '').trim();
    if (!/^\d{4}-\d{2}$/.test(month)) return { total: 0, remaining: 0 };

    const normalizePmType = (v) =>
      String(v || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .toLowerCase()
        .replace(/\s+/g, '');

    const isPmDone = (p) => {
      const st = String(p?.pmState || p?.status || '').trim().toUpperCase();
      return (
        st === 'EFFECTUEE' ||
        st === 'DONE' ||
        st === 'CLOSED' ||
        st === 'CLOSED COMPLETE' ||
        st === 'CLOSED_COMPLETE' ||
        st === 'CLOSEDCOMPLETE' ||
        st === 'AWAITING CLOSURE' ||
        st === 'AWAITING_CLOSURE'
      );
    };

    const ymdToDate = (ymd) => {
      const s = String(ymd || '').slice(0, 10);
      const m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (!m) return null;
      return new Date(`${m[1]}-${m[2]}-${m[3]}T00:00:00`);
    };

    const daysBetween = (aYmd, bYmd) => {
      const a = ymdToDate(aYmd);
      const b = ymdToDate(bYmd);
      if (!a || !b) return null;
      const ms = b.getTime() - a.getTime();
      return Math.round(ms / (24 * 60 * 60 * 1000));
    };

    const isRetiredSiteId = (siteId) => {
      const sid = String(siteId || '').trim();
      if (!sid) return false;
      const s = (Array.isArray(sites) ? sites : []).find((x) => String(x?.id || '').trim() === sid);
      return Boolean(s?.retired);
    };

    const interventionsByKey = new Map(
      (Array.isArray(interventions) ? interventions : [])
        .filter(Boolean)
        .map((i) => [getInterventionKey(i.siteId, String(i?.plannedDate || '').slice(0, 10), i.epvType), i])
    );

    const buildVidangeEventsFromSites = () => {
      const out = [];
      const list = Array.isArray(sites) ? sites : [];
      const norm = (d) => {
        const s = String(d || '').slice(0, 10);
        return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : '';
      };

      list
        .filter((site) => site)
        .forEach((site) => {
          const updated = typeof getUpdatedSite === 'function' ? getUpdatedSite(site) : site;
          if (updated?.retired) return;

          const pushOne = (epvType, rawDate) => {
            const src = norm(rawDate);
            if (!src) return;
            const shifted = typeof ymdShiftForWorkdays === 'function' ? ymdShiftForWorkdays(src) : '';
            const plannedDate = String(shifted || src).slice(0, 10);
            if (String(plannedDate).slice(0, 7) !== month) return;

            const intervention =
              interventionsByKey.get(getInterventionKey(site.id, plannedDate, epvType)) ||
              interventionsByKey.get(getInterventionKey(site.id, src, epvType)) ||
              null;

            out.push({
              id: intervention?.id || `${site.id}:${epvType}:${plannedDate}`,
              siteId: String(site.id),
              plannedDate,
              epvType,
              status: String(intervention?.status || 'planned')
            });
          };

          pushOne('EPV1', updated?.epv1);
          pushOne('EPV2', updated?.epv2);
          pushOne('EPV3', updated?.epv3);
        });

      return out;
    };

    const vidangesInMonth = buildVidangeEventsFromSites().filter((v) => !isRetiredSiteId(v?.siteId));

    const pendingEpv23BySiteId = (() => {
      const s = new Set();
      vidangesInMonth.forEach((i) => {
        if (!i) return;
        if (isClosedInterventionStatus(i?.status)) return;
        const t = String(i?.epvType || '').trim().toUpperCase();
        if (t !== 'EPV2' && t !== 'EPV3') return;
        const sid = String(i?.siteId || '').trim();
        if (sid) s.add(sid);
      });
      return s;
    })();

    const pmInMonth = (Array.isArray(pmAssignments) ? pmAssignments : [])
      .filter(Boolean)
      .filter((p) => String(p?.plannedDate || '').slice(0, 7) === month)
      .filter((p) => {
        const mt = normalizePmType(p?.maintenanceType);
        return mt === 'fullpmwo';
      })
      .filter((p) => !isRetiredSiteId(p?.siteId));

    const pendingPm = pmInMonth.filter((p) => !isPmDone(p));

    const findLinkedEpv1ForPm = (p) => {
      const mt = normalizePmType(p?.maintenanceType);
      if (mt !== 'fullpmwo') return null;

      const siteId = String(p?.siteId || '').trim();
      const pd = String(p?.plannedDate || '').slice(0, 10);
      if (!siteId || !pd) return null;

      const candidates = vidangesInMonth
        .filter((i) => String(i?.epvType || '').trim().toUpperCase() === 'EPV1')
        .filter((i) => String(i?.siteId || '').trim() === siteId)
        .filter((i) => i?.plannedDate);

      let best = null;
      let bestAbs = null;
      candidates.forEach((i) => {
        const diff = daysBetween(pd, i.plannedDate);
        if (diff === null) return;
        const abs = Math.abs(diff);
        const ok = abs === 0 || (abs >= 2 && abs <= 6);
        if (!ok) return;
        if (bestAbs === null || abs < bestAbs) {
          bestAbs = abs;
          best = i;
        }
      });
      return best;
    };

    const today = new Date().toISOString().slice(0, 10);

    // Dédup: si une PM pending masque son EPV1 linked (focus PM), on retire cet EPV1 du compteur
    const hiddenVidangeIds = new Set();
    pendingPm.forEach((p) => {
      const linked = findLinkedEpv1ForPm(p);
      if (!linked) return;

      const linkedOverdue = String(linked?.plannedDate || '').slice(0, 10) < today;
      const siteId = String(p?.siteId || '').trim();
      const focusVidange = Boolean(linkedOverdue) || pendingEpv23BySiteId.has(siteId);

      if (!focusVidange && linked?.id) {
        hiddenVidangeIds.add(String(linked.id));
      }
    });

    const vidangesTotal = vidangesInMonth
      .filter((i) => {
        if (String(i?.epvType || '').trim().toUpperCase() !== 'EPV1') return true;
        return !hiddenVidangeIds.has(String(i?.id || ''));
      });

    const pendingVidanges = vidangesInMonth
      .filter((i) => !isClosedInterventionStatus(i?.status))
      .filter((i) => {
        if (String(i?.epvType || '').trim().toUpperCase() !== 'EPV1') return true;
        return !hiddenVidangeIds.has(String(i?.id || ''));
      });

    const pmTotal = pmInMonth.length;
    const pmRemaining = pendingPm.length;
    const vidTotal = vidangesTotal.length;
    const vidRemaining = pendingVidanges.length;

    return {
      total: pmTotal + vidTotal,
      remaining: pmRemaining + vidRemaining
    };
  }, [isTechnician, interventionsMonth, interventions, sites, pmAssignments, getUpdatedSite]);

  const technicianPendingTasksCount = technicianTasksCount.remaining;

  useEffect(() => {
    if (isTechnician && authUser?.technicianName) {
      setFilterTechnician(authUser.technicianName);
      setShowCalendar(false);
    }
  }, [isTechnician, authUser?.technicianName]);

  useEffect(() => {
    if (!isWarehouse) return;
    if (showWarehouseReturns) setShowWarehouseReturns(false);
    if (warehouseRevokeOpen) setWarehouseRevokeOpen(false);
    if (showCalendar) setShowCalendar(false);
  }, [isWarehouse, showWarehouseReturns, warehouseRevokeOpen, showCalendar]);

  useEffect(() => {
    if (!authUser?.id || authUser?.role !== 'technician') return;
    try {
      const k = `tech_seen_sent_at:${String(authUser.id)}`;
      const v = localStorage.getItem(k);
      setTechnicianSeenSentAt(String(v || ''));
    } catch {
      setTechnicianSeenSentAt('');
    }
  }, [authUser?.id, authUser?.role]);

  useEffect(() => {
    if (!authUser?.id) return;

    if (DISABLE_META_VERSION_POLLING) return;

    let isActive = true;
    let isRefreshing = false;
    let isChecking = false;
    let lastVersion = null;
    let lastCheckedAt = 0;
    let lastVisibilityCheckAt = 0;

    const refreshAll = async () => {
      if (!isActive) return;
      if (isRefreshing) return;
      isRefreshing = true;
      try {
        await loadData();
      } catch {
        // ignore
      }
      try {
        await loadFicheHistory();
      } catch {
        // ignore
      }
      try {
        await loadInterventions(interventionsMonth, interventionsStatus, interventionsTechnicianUserId);
      } catch {
        // ignore
      }
      isRefreshing = false;
      try {
        if (authUser?.role === 'technician') {
          await loadPmAssignments(interventionsMonth);
        }
      } catch {
        // ignore
      }
    };

    const checkVersion = async () => {
      if (!isActive) return;
      if (isChecking) return;

      const now = Date.now();
      if (now - lastCheckedAt < 2 * 60 * 1000) return;
      lastCheckedAt = now;
      isChecking = true;
      try {
        const data = await apiFetchJson('/api/meta/version', { method: 'GET' });
        const v = String(data?.version || '');
        if (!v) return;
        if (lastVersion === null) {
          lastVersion = v;
          await refreshAll();
          return;
        }
        if (v !== lastVersion) {
          lastVersion = v;
          await refreshAll();
        }
      } catch {
        // ignore
      } finally {
        isChecking = false;
      }
    };

    checkVersion();
    const intervalId = null;
    const safeCheckVersion = () => {
      const now = Date.now();

      // Anti double-trigger (visibility + focus enchaînés)
      if (now - lastVisibilityCheckAt < 1000) return;
      lastVisibilityCheckAt = now;

      checkVersion();
    };
    const onFocus = () => safeCheckVersion();
    const onVisibility = () => {
      if (!document.hidden) safeCheckVersion();
    };

    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      isActive = false;
      if (intervalId) clearInterval(intervalId);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [
    authUser?.id,
    authUser?.role,
    interventionsMonth,
    interventionsStatus,
    interventionsTechnicianUserId
  ]);
  
  const monthToRange = (yyyymm) => {
    const [y, m] = String(yyyymm || '').split('-').map((v) => Number(v));
    if (!y || !m) return null;
    const start = new Date(y, m - 1, 1);
    start.setHours(0, 0, 0, 0);
    const end = new Date(y, m, 0);
    end.setHours(23, 59, 59, 999);
    return { start, end };
  };

  const isInMonth = (iso, yyyymm) => {
    if (!iso) return false;
    const range = monthToRange(yyyymm);
    if (!range) return false;
    const d = new Date(iso);
    return d >= range.start && d <= range.end;
  };

  const filteredFicheHistory = ficheHistory
    .filter((fiche) => !managerZoneLock || String(fiche?.zone || '').trim() === managerZoneLock)
    .filter((fiche) => {
      if (historyStatus !== 'all' && fiche.status !== historyStatus) return false;

      if (historyInterventionStatus !== 'all') {
        const st = String(fiche?.interventionStatus || '').trim();
        if (historyInterventionStatus === 'none') {
          if (st) return false;
        } else {
          if (st !== historyInterventionStatus) return false;
        }
      }

      const query = historyQuery.trim().toLowerCase();
      if (query) {
        const haystack = [
          fiche.ticketNumber,
          fiche.siteName,
          fiche.technician,
          String(fiche.siteId ?? '')
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      if (historyDateFrom) {
        const from = new Date(historyDateFrom);
        from.setHours(0, 0, 0, 0);
        const gen = new Date(fiche.dateGenerated);
        gen.setHours(0, 0, 0, 0);
        if (gen < from) return false;
      }

      if (historyDateTo) {
        const to = new Date(historyDateTo);
        to.setHours(23, 59, 59, 999);
        const gen = new Date(fiche.dateGenerated);
        if (gen > to) return false;
      }

      return true;
    })
    .sort((a, b) => {
      if (historySort === 'oldest') {
        return new Date(a.dateGenerated) - new Date(b.dateGenerated);
      }
      if (historySort === 'ticket') {
        return String(a.ticketNumber).localeCompare(String(b.ticketNumber));
      }
      if (historySort === 'planned') {
        const da = String(a?.plannedDate || '').slice(0, 10);
        const db = String(b?.plannedDate || '').slice(0, 10);
        if (da && db) return da.localeCompare(db);
        if (da) return -1;
        if (db) return 1;
        return new Date(b.dateGenerated) - new Date(a.dateGenerated);
      }
      return new Date(b.dateGenerated) - new Date(a.dateGenerated);
    });

  if (authChecking) {
    return (
      <div className="min-h-screen bg-paper p-4 flex items-center justify-center">
        <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6">
          <div className="flex flex-col items-center text-center gap-3">
            <div className="bg-indigo-600 text-white rounded-2xl p-4">
              <Activity size={28} />
            </div>
            <div className="font-bold text-gray-900 text-lg">Gestion Maintenance & Vidanges</div>
            <div className="text-sm text-gray-600">
              Planifie, suis et historise les vidanges de tes générateurs.
            </div>
            <div className="text-sm text-gray-600">
              Interventions, fiches et compteurs (NH) dans une seule application.
            </div>
            <img
              src={STHIC_LOGO_SRC}
              alt="STHIC"
              className="h-14 mt-3 w-auto max-w-[260px] object-contain"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="mt-3 flex items-center gap-2 text-gray-500 text-sm">
              <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
              Chargement…
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!authUser) {
    return (
      <div className="min-h-screen bg-paper flex items-center justify-center p-4 relative overflow-hidden">
        {renderPwaUpdateBadge()}
        {renderPwaUpdateBanner()}
        <div
          className="absolute inset-0 pointer-events-none z-0"
          aria-hidden="true"
        >
          <div className="absolute -top-16 -left-16 w-72 h-72 rounded-full bg-indigo-200/40 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-sky-200/40 blur-3xl" />
          <div className="absolute inset-0 grid grid-cols-4 sm:grid-cols-6 gap-10 place-items-center opacity-[0.08] text-indigo-700">
            <Activity size={44} />
            <Calendar size={44} />
            <Upload size={44} />
            <Download size={44} />
            <Users size={44} />
            <TrendingUp size={44} />
            <Filter size={44} />
            <Edit size={44} />
            <CheckCircle size={44} />
            <RotateCcw size={44} />
            <Trash2 size={44} />
            <Plus size={44} />
            <Activity size={44} />
            <Calendar size={44} />
            <Upload size={44} />
            <Download size={44} />
            <Users size={44} />
            <TrendingUp size={44} />
            <Filter size={44} />
            <Edit size={44} />
            <CheckCircle size={44} />
            <RotateCcw size={44} />
            <Trash2 size={44} />
            <Plus size={44} />
          </div>
        </div>
        <div
          className="absolute inset-0 pointer-events-none z-[1]"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle at center, rgba(249,250,251,0.98) 0%, rgba(249,250,251,0.88) 32%, rgba(249,250,251,0.55) 52%, rgba(249,250,251,0.00) 78%)'
          }}
        />
        <div className="relative z-10 bg-white rounded-lg shadow-xl max-w-md w-full p-6">
          <div className="text-center mb-6">
            <div className="w-16 h-16 mx-auto bg-indigo-600 rounded-full flex items-center justify-center text-white mb-4">
              <Activity size={28} />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Gestion Maintenance & Vidanges</h1>
            <p className="text-gray-600 mt-1">Connexion</p>
            <div className="text-sm text-gray-600 mt-3">
              Planifie, suis et historise les vidanges de tes générateurs.
            </div>
            <div className="text-sm text-gray-600">
              Interventions, fiches et compteurs (NH) dans une seule application.
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-3">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => {
                  setLoginEmail(e.target.value);
                  setLoginError('');
                }}
                className="w-full border border-gray-300 rounded-lg px-4 py-2"
                placeholder="ex: admin@domaine.com"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Mot de passe</label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => {
                  setLoginPassword(e.target.value);
                  setLoginError('');
                }}
                className="w-full border border-gray-300 rounded-lg px-4 py-2"
                placeholder="********"
              />
            </div>

            {loginError && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-3 py-2 text-sm">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 font-semibold"
            >
              Se connecter
            </button>

            <img
              src={STHIC_LOGO_SRC}
              alt="STHIC"
              className="h-16 mt-4 w-auto max-w-[300px] object-contain mx-auto"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </form>
        </div>
      </div>
    );
  }

return (
    <div className="min-h-[100svh] bg-paper md:min-h-screen">
      {renderPwaUpdateBadge()}
      {renderPwaUpdateBanner()}

      {/* Modale d'avertissement d'inactivité */}
      {inactivityWarningOpen && (
        <div className="fixed inset-0 z-[9999] bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full overflow-hidden">
            <div className="bg-amber-500 text-white px-5 py-4 flex items-center gap-3">
              <Bell size={22} className="flex-shrink-0" />
              <span className="font-bold text-base">Déconnexion automatique</span>
            </div>
            <div className="p-5 space-y-4">
              <p className="text-gray-700 text-sm leading-relaxed">
                Vous êtes inactif depuis un moment. Vous serez automatiquement déconnecté dans{' '}
                <span className="font-bold text-amber-700 text-base">
                  {inactivitySecondsLeft >= 60
                    ? `${Math.ceil(inactivitySecondsLeft / 60)} min ${inactivitySecondsLeft % 60 > 0 ? `${inactivitySecondsLeft % 60} sec` : ''}`
                    : `${inactivitySecondsLeft} sec`}
                </span>.
              </p>
              <p className="text-xs text-gray-500">
                Votre email et mot de passe resteront pré-remplis sur la page de connexion.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    lastActivityRef.current = Date.now();
                    try { localStorage.setItem(INACTIVITY_STORAGE_KEY, String(Date.now())); } catch {}
                    setInactivityWarningOpen(false);
                  }}
                  className="flex-1 bg-indigo-600 text-white py-2.5 rounded-lg hover:bg-indigo-700 font-semibold text-sm"
                >
                  Rester connecté
                </button>
                <button
                  onClick={() => handleAutoLogout()}
                  className="flex-1 bg-gray-200 text-gray-800 py-2.5 rounded-lg hover:bg-gray-300 font-semibold text-sm"
                >
                  Se déconnecter
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Popup infos dernière vidange (badge +3 mois) */}
      {vidangeInfoSite && (
        <div
          className="fixed inset-0 z-[9999] bg-black/60 flex items-center justify-center p-4"
          onClick={() => setVidangeInfoSite(null)}
        >
          <div
            className="bg-white rounded-xl shadow-2xl max-w-sm w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-purple-600 text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <AlertTriangle size={22} className="flex-shrink-0" />
                <span className="font-bold text-base">Dernière vidange</span>
              </div>
              <button onClick={() => setVidangeInfoSite(null)} className="hover:bg-purple-700 p-1 rounded">
                <X size={18} />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="text-sm font-bold text-gray-900">{vidangeInfoSite?.nameSite || '-'}</div>
              <div className="text-xs text-gray-500 font-mono">{vidangeInfoSite?.idSite || '-'}</div>
              <div className="space-y-2">
                <div className="flex items-center justify-between bg-purple-50 border border-purple-200 rounded-lg px-3 py-2">
                  <span className="text-sm text-gray-700 font-semibold">Date DV</span>
                  <span className="text-sm text-gray-900 font-bold">
                    {vidangeInfoSite?.dateDV ? formatDate(vidangeInfoSite.dateDV) : 'Non renseignée'}
                  </span>
                </div>
                <div className="flex items-center justify-between bg-purple-50 border border-purple-200 rounded-lg px-3 py-2">
                  <span className="text-sm text-gray-700 font-semibold">NH1 DV</span>
                  <span className="text-sm text-gray-900 font-bold">
                    {Number.isFinite(Number(vidangeInfoSite?.nh1DV)) ? `${vidangeInfoSite.nh1DV} H` : '-'}
                  </span>
                </div>
              </div>
              <div className="text-xs text-purple-700 bg-purple-50 border border-purple-200 rounded-lg px-3 py-2">
                Ce site n'a pas été vidangé depuis plus de 3 mois.
              </div>
              <button
                onClick={() => setVidangeInfoSite(null)}
                className="w-full bg-gray-200 text-gray-800 py-2.5 rounded-lg hover:bg-gray-300 font-semibold text-sm"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Centre de quarantaine NH (persisté — Auto / Manuel / RMS) */}
      {quarantineOpen && (
        <NhQuarantineCenterModal
          open={quarantineOpen}
          apiFetchJson={apiFetchJson}
          canFixNh1Dv={Boolean(isAdmin || isAnyManager)}
          onRefresh={async () => { await loadData(); await loadNhQuarantineCount(); }}
          onClose={() => { setQuarantineOpen(false); loadNhQuarantineCount(); }}
        />
      )}

      {/* Fiche GE — sélecteur de site */}
      {gePickerOpen && (
        <GeSitePickerModal
          sites={isTechnician || managerZoneLock ? filteredSites : sites}
          onClose={() => setGePickerOpen(false)}
          onSelect={(s) => {
            setGePickerOpen(false);
            setGeHistorySite(s);
          }}
        />
      )}

      {/* Historique GE — fiche suivie maintenance par générateur */}
      {geHistorySite && (
        <GeHistoryModal
          site={geHistorySite}
          onClose={() => setGeHistorySite(null)}
          apiFetchJson={apiFetchJson}
          canManage={isAdmin || isAnyManager}
          onDataChanged={() => { try { loadData(); } catch { /* ignore */ } }}
        />
      )}

      {/* Analyse des données — croisements PM × Vidanges */}
      {dataAnalysisOpen && (
        <DataAnalysisModal
          open={dataAnalysisOpen}
          onClose={() => setDataAnalysisOpen(false)}
          apiFetchJson={apiFetchJson}
          isSuperAdmin={isSuperAdmin}
          userZone={authZone}
        />
      )}

      {exportBusy && (
        <div className="fixed inset-0 z-[60] bg-black/30 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-5">
            <div className="font-bold text-gray-800 mb-1">Export en cours…</div>
            <div className="text-sm text-gray-600 mb-3">{exportStep || 'Préparation…'} ({exportProgress}%)</div>
            <div className="w-full h-2 bg-gray-200 rounded">
              <div
                className="h-2 bg-slate-800 rounded"
                style={{ width: `${Math.max(0, Math.min(100, Number(exportProgress) || 0))}%` }}
              />
            </div>
          </div>
        </div>
      )}
      <div className="flex min-h-[100svh] md:min-h-screen">
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-indigo-900/35 z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        <div
          className={`bg-indigo-950 bg-gradient-to-b from-indigo-950 via-indigo-900 to-indigo-950 text-white border-indigo-900/60 border-r-4 border-r-sky-400/30 flex flex-col p-4 pt-4 pb-[calc(env(safe-area-inset-bottom)+1rem)] md:pt-20 gap-1 fixed md:sticky top-0 left-0 h-[100svh] md:h-screen overflow-y-auto z-50 md:z-auto transform transition-transform md:translate-x-0 md:transition-[width,padding,transform] ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } ${
            sidebarDockedOpen ? 'md:w-64 md:p-4' : 'md:w-0 md:p-0 md:border-r-0 md:overflow-hidden'
          }`}
        >
          <div className="flex items-center gap-2 px-2 py-2">
            <Activity size={20} className="text-slate-100/90" />
            <div className="text-lg font-bold text-slate-100 leading-tight">Navigation</div>
            <div className="ml-auto flex items-center">
              <button
                type="button"
                onClick={() => setSidebarDockedOpen(!sidebarDockedOpen)}
                className="hidden md:inline-flex p-2 rounded hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950"
                title="Ouvrir le menu"
              >
                <Menu size={20} />
              </button>
              <button
                type="button"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden p-2 rounded hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="h-px bg-slate-700/60 my-1" />


          {menuSectionData && <MenuSectionTitle>Sites &amp; données</MenuSectionTitle>}

        {(
          <SidebarSitesActions
            canWriteSites={canWriteSites}
            canImportSites={canImportSites} 
            canExportSites={canExportExcel && !isTechnician}
            onCloseSidebar={() => setSidebarOpen(false)}
            onToggleAddForm={() => setShowAddForm(!showAddForm)}
            importBusy={importBusy}
            importStep={importStep}
            importProgress={importProgress}
            onImportExcelChange={handleImportExcel}
            sitesCount={sites.length}
            exportBusy={exportBusy}
            onExportExcel={handleExportExcel}
            canImportVidanges={Boolean(isAdmin || isAnyManager)}
            vidangesImportBusy={vidangesImportBusy}
            vidangesImportStep={vidangesImportStep}
            vidangesImportProgress={vidangesImportProgress}
            onImportVidangesChange={handleImportVidanges}
            canImportConsoleRms={Boolean(isAdmin || isAnyManager)}
            consoleRmsImportBusy={consoleRmsImportBusy}
            consoleRmsImportStep={consoleRmsImportStep}
            consoleRmsImportProgress={consoleRmsImportProgress}
            onImportConsoleRmsChange={handleImportConsoleRms}
            canImportGeCuratives={Boolean(isAdmin || isAnyManager)}
            geCurativesImportBusy={geCurativesImportBusy}
            geCurativesImportStep={geCurativesImportStep}
            geCurativesImportProgress={geCurativesImportProgress}
            onImportGeCurativesChange={handleImportGeCuratives}
          />
        )}

          {!isWarehouse && (
            <button
              onClick={() => {
                setSidebarOpen(false);
                setGePickerOpen(true);
              }}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
            >
              <History size={18} />
              Fiche GE d'un site
            </button>
          )}

          {(isAdmin || isAnyManager) && (
            <button
              onClick={() => {
                setSidebarOpen(false);
                setDataAnalysisOpen(true);
              }}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
            >
              <TrendingUp size={18} />
              Analyse des données
            </button>
          )}

          {menuSectionNh && <MenuSectionTitle>Compteurs NH</MenuSectionTitle>}

          {isTechnician && (
            <button
              onClick={() => {
                setSidebarOpen(false);
                setTechnicianNhSiteUpdateOpen(true);
              }}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
            >
              <RotateCcw size={18} />
              Mettre à jour NH d'un site
            </button>
          )}

          {!isWarehouse && (isTechnician || isAnyManager || isAdmin) && (
            <button
              onClick={() => {
                setSidebarOpen(false);
                setQuarantineOpen(true);
              }}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
            >
              <AlertTriangle size={18} />
              Quarantaine NH
              {nhPendingCount > 0 && (
                <span className="ml-auto bg-amber-500 text-amber-950 text-xs font-bold px-2 py-0.5 rounded-full">
                  {nhPendingCount}
                </span>
              )}
            </button>
          )}

          {menuSectionInterventions && (
            <MenuSectionCollapsible
              title="Interventions & vidanges"
              open={menuOpenVidanges}
              onToggle={() => setMenuOpenVidanges(!menuOpenVidanges)}
            />
          )}

          {menuSectionInterventions && menuOpenVidanges && (<>
          {!isWarehouse && (!isTechnician ? (
            <button
              onClick={async () => {
                setSidebarOpen(false);
                setShowCalendar(true);
                try {
                  await refreshUsers();
                } catch {
                  // ignore
                }
              }}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
            >
              <Calendar size={18} />
              Calendrier
            </button>
          ) : (
            <button
              onClick={async () => {
                setSidebarOpen(false);
                setShowCalendar(true);
                try {
                  setTechCalendarMonth(interventionsMonth);
                } catch {
                  // ignore
                }
                try {
                  await loadInterventions();
                } catch {
                  // ignore
                }
                try {
                  await loadPmAssignments(interventionsMonth);
                } catch {
                  // ignore
                }
              }}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
            >
              <Calendar size={18} />
              Calendrier
            </button>
          ))}

          {canUseInterventions && (
            <button
              onClick={async () => {
                setSidebarOpen(false);
                if (isAdmin || isAnyManager) {
                  try {
                    await refreshUsers();
                  } catch {
                    // ignore
                  }
                }
                setInterventionsStatus('all');
                setInterventionsTechnicianUserId('all');
                setTechnicianInterventionsTab(isTechnician ? 'tomorrow' : 'month');
                setShowTechnicianInterventionsFilters(false);
                setShowInterventions(true);
                try {
                  await loadInterventions(interventionsMonth, 'all', 'all');
                } catch {
                  // ignore
                }
                if (!isWarehouse) {
                  try {
                    await loadPmAssignments(interventionsMonth);
                  } catch {
                    // ignore
                  }
                }
              }}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
            >
              <CheckCircle size={18} />
              {isTechnician ? 'Mes interventions' : 'Interventions'}
            </button>
          )}

          {(
            <button
              onClick={() => {
                setSidebarOpen(false);
                setShowHistory(true);
              }}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
            >
              <Activity size={18} />
              Historique
            </button>

          )}

          {isAdmin && (
            <button
              onClick={() => {
                setSidebarOpen(false);

                setWarehouseReturnsQuery('');
                setWarehouseReturnsDateFrom('');
                setWarehouseReturnsDateTo('');
                setWarehouseReturnsSort('newest');

                (async () => {
                  try {
                    await loadFicheHistory();
                  } catch {
                    // ignore
                  }
                  setShowWarehouseReturns(true);
                })();

              }}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
            >
              <Activity size={18} />
              <span className="flex-1">Retour Magasinier</span>
              <span
                className={`ml-auto px-2 py-0.5 rounded-full text-[11px] font-bold ${
                  warehouseReturnsCount > 0 ? 'bg-amber-400 text-slate-900' : 'bg-white/10 text-white'
                }`}
              >
                {warehouseReturnsCount}
              </span>
            </button>
          )}

          {(isAdmin || (canManagerVidangeActions && !isManagerBzvPool)) && (
            <button
              onClick={() => {
                setSidebarOpen(false);
                (async () => {
                  try {
                    await loadFicheHistory();
                  } catch {
                    // ignore
                  }
                  setShowAirFilterHistory(true);
                })();
              }}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
            >
              <Filter size={18} />
              <span className="flex-1">Historique consommables GE</span>
            </button>
          )}

          {(isWarehouse || (canManagerVidangeActions && !isManagerBzvPool)) && (
            <button
              onClick={() => {
                setSidebarOpen(false);
                (async () => {
                  try { await refreshUsers(); } catch { /* ignore */ }
                  try { await loadFicheHistory(); } catch { /* ignore */ }
                })();
                setShowColisKits(true);
                setColisKitsResult(null);
              }}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
            >
              <Package size={18} />
              <span className="flex-1">Colis Kits Vidanges</span>
            </button>
          )}

          {isWarehouse && (
            <button
              onClick={() => {
                setSidebarOpen(false);

                setWarehouseProcessQuery('');
                setWarehouseProcessDateFrom('');
                setWarehouseProcessDateTo('');
                setWarehouseProcessStatus('all');
                setWarehouseProcessSort('newest');

                setShowWarehouseProcess(true);
              }}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
            >
              <Activity size={18} />
              <span className="flex-1">Fiches process</span>
              <span
                className={`ml-auto px-2 py-0.5 rounded-full text-[11px] font-bold ${
                  warehouseProcessCount > 0 ? 'bg-amber-400 text-slate-900' : 'bg-white/10 text-white'
                }`}
              >
                {warehouseProcessCount}
              </span>
            </button>
          )}

          {(isWarehouse || (canManagerVidangeActions && !isManagerBzvPool)) && (
            <button
              onClick={() => {
                setSidebarOpen(false);
                (async () => {
                  try {
                    await loadStockMovements();
                  } catch {
                    // ignore
                  }
                  setShowStockConsumables(true);
                })();
              }}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
            >
              <Package size={18} />
              <span className="flex-1">Stocks consommables GE</span>
            </button>
          )}

          {isWarehouse && (
            <button
              onClick={() => {
                setSidebarOpen(false);
                (async () => {
                  try {
                    await loadFicheHistory();
                  } catch {
                    // ignore
                  }
                  setShowAirFilterHistory(true);
                })();
              }}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
            >
              <Filter size={18} />
              <span className="flex-1">Historique consommables GE</span>
            </button>
          )}
          </>)}

          {menuSectionPm && <MenuSectionTitle>Maintenance planifiée</MenuSectionTitle>}

          {canUsePm && (
            <button
              onClick={async () => {
                setSidebarOpen(false);
                try {
                  await refreshUsers();
                } catch {
                  // ignore
                }
                setShowAddForm(false);
                setShowUpdateForm(false);
                setShowEditForm(false);
                setShowResetConfirm(false);
                setShowDeleteConfirm(false);
                setShowCalendar(false);
                setShowHistory(false);
                setShowFicheModal(false);
                setShowBannerUpload(false);
                setShowDayDetailsModal(false);
                setShowInterventions(false);

                setShowPm(true);
                const m = pmMonth || new Date().toISOString().slice(0, 7);
                await refreshPmAll(m);
              }}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
            >
              <TrendingUp size={18} />
              Maintenances (PM)
            </button>
          )}

          {menuSectionHtc && (
            <MenuSectionCollapsible
              title="Magasin & Stocks HTC"
              open={menuOpenHtc}
              onToggle={() => setMenuOpenHtc(!menuOpenHtc)}
            />
          )}

          {menuSectionHtc && menuOpenHtc && (<>
            <button
              onClick={() => {
                setSidebarOpen(false);
                setWarehouseSection('htc'); setHtcInitialTab('stock');
                setShowHtcWarehouse(true);
              }}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
            >
              <Boxes size={18} />
              <span className="flex-1">Stock matériel HTC</span>
            </button>

            <button
              onClick={() => {
                setSidebarOpen(false);
                setWarehouseSection('htc'); setHtcInitialTab('demandes');
                setShowHtcWarehouse(true);
              }}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
            >
              <ClipboardList size={18} />
              <span className="flex-1">Demandes matériel HTC</span>
            </button>

            {(isWarehouse || isAdmin) && (
              <button
                onClick={() => {
                  setSidebarOpen(false);
                  setWarehouseSection('htc'); setHtcInitialTab('bons');
                  setShowHtcWarehouse(true);
                }}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
              >
                <FileText size={18} />
                <span className="flex-1">Bons entrée / sortie / retour</span>
              </button>
            )}

            {(isWarehouse || isAdmin) && (
              <button
                onClick={() => {
                  setSidebarOpen(false);
                  setWarehouseSection('htc'); setHtcInitialTab('articles');
                  setShowHtcWarehouse(true);
                }}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
              >
                <Package size={18} />
                <span className="flex-1">Articles HTC</span>
              </button>
            )}
          </>)}

          {menuSectionAdmin && <MenuSectionTitle>Administration</MenuSectionTitle>}

          {canReset && (
            <button
              onClick={() => {
                setSidebarOpen(false);
                setShowResetConfirm(true);
              }}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
            >
              <X size={18} />
              Réinitialiser
            </button>
          )}

          {canManageUsers && (
            <button
              onClick={() => {
                setSidebarOpen(false);
                setShowUsersModal(true);
              }}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
            >
              <Users size={18} />
              Utilisateurs
            </button>
          )}

          {isAdmin && (
            <button
              onClick={async () => {
                setSidebarOpen(false);
                setShowPresenceModal(true);
                setPresenceTab('history');
                try {
                  await refreshUsers();
                } catch {
                  // ignore
                }
                try {
                  await loadAuditLogs();
                } catch {
                  // ignore
                }
              }}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
            >
              <Activity size={18} />
              Historique connexions
            </button>
          )}

          {!DISABLE_PRESENCE_FEATURE && (
            <button
              onClick={() => {
                setSidebarOpen(false);
                setShowPresenceModal(true);
              }}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 flex items-center gap-2 text-base font-semibold"
            >
              <Activity size={18} />
              Présence
            </button>
          )}

          <div className="mt-auto pt-4 pb-3 flex justify-center">
            <img
              src={`${STHIC_LOGO_SRC}?v=${APP_VERSION}`}
              alt="STHIC"
              className="h-24 w-auto object-contain"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        </div>

        <div className="flex-1 min-w-0 flex flex-col">
          <div className="bg-white border-b border-gray-200 shadow-sm px-3 sm:px-6 md:px-10 py-3 sticky top-0 z-40">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  className="md:hidden p-2 rounded hover:bg-gray-100"
                >
                  <Menu size={20} />
                </button>
                {!sidebarDockedOpen && (
                  <button
                    type="button"
                    onClick={() => setSidebarDockedOpen(true)}
                    className="hidden md:inline-flex p-2 rounded hover:bg-gray-100"
                    title="Ouvrir le menu"
                  >
                    <Menu size={20} />
                  </button>
                )}
                <Activity className="text-blue-600" size={24} />
                <div className="min-w-0">
                  <div className="text-lg sm:text-xl font-bold text-gray-800">Gestion Maintenance & Vidanges</div>
                  <div className="text-xs text-gray-600">Version {APP_VERSION} - Suivi H24/7j avec Fiches</div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full lg:w-auto">
                <div className="text-left sm:text-right">
                  <div className="text-xs text-gray-500">Aujourd'hui</div>
                  <div className="text-sm sm:text-lg font-semibold text-gray-800">{formatDate(new Date().toISOString())}</div>
                  <div className="text-xs text-gray-500 mt-1 flex flex-col gap-1 min-w-0 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2 sm:justify-end">
                    <span className="min-w-0 truncate">
                      {authUser.email} ({authUser.role})
                    </span>
                    {isViewer && (
                      <span className="bg-slate-100 text-slate-700 border border-slate-200 px-2 py-0.5 rounded-full font-semibold">
                        Lecture seule
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 sm:justify-end sm:items-center">

                  <NotificationsBell apiFetchJson={apiFetchJson} enabled={isAdmin || isAnyManager} />
                  <button
                    onClick={() => {
                      setAccountForm({ password: '', confirm: '' });
                      setAccountError('');
                      setShowAccountModal(true);
                    }}
                    className="bg-slate-800 text-white px-3 py-2 rounded-lg hover:bg-slate-900 text-sm font-semibold"
                  >
                    Mon compte
                  </button>
                  <button
                    onClick={handleLogout}
                    className="bg-gray-200 text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-300 text-sm font-semibold"
                  >
                    Déconnexion
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="p-2 sm:p-4 md:p-6">
            <div className="max-w-7xl mx-auto">
              {isWarehouse ? (
                <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 mb-4 md:mb-6">
                  <div className="inline-flex w-full sm:w-auto rounded-lg border border-gray-200 overflow-hidden mb-4">
                    <button
                      onClick={() => setWarehouseSection('vidanges')}
                      className={`flex-1 sm:flex-none px-3.5 py-2.5 sm:py-1.5 text-xs font-bold ${warehouseSection === 'vidanges' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-500 hover:bg-gray-50'}`}>
                      Interventions &amp; Vidanges
                    </button>
                    <button
                      onClick={() => setWarehouseSection('htc')}
                      className={`flex-1 sm:flex-none px-3.5 py-2.5 sm:py-1.5 text-xs font-bold border-l border-gray-200 ${warehouseSection === 'htc' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-500 hover:bg-gray-50'}`}>
                      Magasin &amp; Stocks HTC
                    </button>
                  </div>
                  {warehouseSection === 'htc' ? (
                    <HtcDashboard
                      apiFetchJson={apiFetchJson}
                      onOpenModule={(tab, opts = {}) => { setHtcInitialTab(tab); setHtcInitialStockLoc(opts.stockLoc || 'entrepot'); setHtcInitialStockFilter(opts.stockFilter || 'all'); setHtcInitialMovementType(opts.movementType || 'all'); setShowHtcWarehouse(true); }}
                    />
                  ) : (
                  <WarehouseDashboard
                    ficheHistory={ficheHistory}
                    stockSummary={stockSummary}
                    stockMovements={stockMovements}
                    warehouseProcessCount={warehouseProcessCount}
                    warehouseReturnsCount={warehouseReturnsCount}
                    onOpenWarehouseProcess={() => setShowWarehouseProcess(true)}
                    onOpenStockConsumables={() => {
                      (async () => {
                        try { await loadStockMovements(); } catch { /* ignore */ }
                        setShowStockConsumables(true);
                      })();
                    }}
                    onOpenHistory={async () => {
                      try { await loadFicheHistory(); } catch { /* ignore */ }
                      setShowAirFilterHistory(true);
                    }}
                    onRefresh={async () => {
                      try { await loadFicheHistory(); } catch { /* ignore */ }
                      try { await loadStockMovements(); } catch { /* ignore */ }
                    }}
                  />
                  )}
                </div>
              ) : (
                <>
                  <div className="flex flex-col sm:flex-row sm:items-end gap-3">
                    <div className="flex-1">
                      <SitesTechnicianFilter
                        isTechnician={isTechnician}
                        filterTechnician={filterTechnician}
                        onChange={setFilterTechnician}
                        technicians={technicians}
                        filterSite={filterSite}
                        onChangeSite={setFilterSite}
                        sites={filteredSites}
                        filterUrgency={filterUrgency}
                        onToggleUrgency={(key) => {
                          setFilterUrgency((prev) =>
                            prev.includes(key)
                              ? prev.filter((k) => k !== key)
                              : [...prev, key]
                          );
                        }}
                        onResetUrgency={() => setFilterUrgency([])}
                      />
                    </div>
                  </div>

                  <div ref={siteFormAnchorRef} />

                  {showAddForm && (
                    <AddSiteForm
                      formData={formData}
                      setFormData={setFormData}
                      onSubmit={handleAddSite}
                      onClose={() => setShowAddForm(false)}
                      onCancel={() => setShowAddForm(false)}
                    />
                  )}

                  {showUpdateForm && (
                    <UpdateSiteForm
                      selectedSite={selectedSite}
                      formData={formData}
                      setFormData={setFormData}
                      onSubmit={handleUpdateSite}
                      onClose={() => setShowUpdateForm(false)}
                      onCancel={() => setShowUpdateForm(false)}
                    />
                  )}

                  {showEditForm && (
                    <EditSiteForm
                      selectedSite={selectedSite}
                      vidangeIntervention={String(editSiteFormMode || '') === 'vidange' ? vidangeChosenIntervention : null}
                      formData={formData}
                      setFormData={setFormData}
                      mode={editSiteFormMode}
                      onSubmit={editSiteFormMode === 'vidange' ? handleManagerCompleteVidange : handleEditSite}
                      onClose={() => {
                        setShowEditForm(false);
                        setEditSiteFormMode('full');
                        setVidangeChosenIntervention(null);
                        setPendingFicheSite(null);
                      }}
                      onCancel={() => {
                        setShowEditForm(false);
                        setEditSiteFormMode('full');
                        setVidangeChosenIntervention(null);
                        setPendingFicheSite(null);
                      }}
                    />
                  )}

                  {siteEditChoiceOpen && siteEditChoiceSite && (
                    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
                      <div className="bg-white rounded-xl shadow-xl border border-gray-200 w-full max-w-md p-4">
                        <div className="font-bold text-gray-900 mb-1">Choisir une action</div>
                        <div className="text-sm text-gray-600 mb-4 truncate">{siteEditChoiceSite?.nameSite}</div>
                        <div className="flex flex-col gap-2">
                          <button
                            type="button"
                            onClick={async () => {
                              const site = siteEditChoiceSite;
                              setSiteEditChoiceOpen(false);
                              setSiteEditChoiceSite(null);
                              await handleStartManagerVidange(site);
                            }}
                            disabled={Boolean(siteEditChoiceSite?.retired)}
                            className={`px-4 py-2 rounded-lg font-semibold ${siteEditChoiceSite?.retired ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-emerald-600 text-white hover:bg-emerald-700'}`}
                          >
                            Effectuer une vidange
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const site = siteEditChoiceSite;
                              setSiteEditChoiceOpen(false);
                              setSiteEditChoiceSite(null);
                              setSelectedSite(site);
                              setFormData({
                                nameSite: site.nameSite,
                                idSite: site.idSite,
                                technician: site.technician,
                                generateur: site.generateur,
                                capacite: site.capacite,
                                kitVidange: site.kitVidange,
                                nh1DV: site.nh1DV,
                                dateDV: site.dateDV,
                                nh2A: '',
                                dateA: '',
                                retired: site.retired
                              });
                              setShowUpdateForm(true);
                              setTimeout(() => {
                                siteFormAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                              }, 0);
                            }}
                            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 font-semibold"
                          >
                            Mettre à jour le NH
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const site = siteEditChoiceSite;
                              setSiteEditChoiceOpen(false);
                              setSiteEditChoiceSite(null);
                              setSelectedSite(site);
                              setEditSiteFormMode('full');
                              setFormData({
                                nameSite: site.nameSite,
                                idSite: site.idSite,
                                technician: site.technician,
                                generateur: site.generateur,
                                capacite: site.capacite,
                                kitVidange: site.kitVidange,
                                nh1DV: site.nh1DV,
                                dateDV: site.dateDV,
                                nh2A: site.nh2A,
                                dateA: site.dateA,
                                retired: site.retired
                              });
                              setShowEditForm(true);
                              setTimeout(() => {
                                siteFormAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                              }, 0);
                            }}
                            className="bg-sky-600 text-white px-4 py-2 rounded-lg hover:bg-sky-700 font-semibold"
                          >
                            Mettre à jour les infos du site
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setSiteEditChoiceOpen(false);
                              setSiteEditChoiceSite(null);
                            }}
                            className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 font-semibold"
                          >
                            Annuler
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {vidangeInterventionChoiceOpen && vidangeInterventionChoiceSite && (
                    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
                      <div className="bg-white rounded-xl shadow-xl border border-gray-200 w-full max-w-lg p-4">
                        <div className="font-bold text-gray-900 mb-1">Choisir l'intervention à clôturer</div>
                        <div className="text-sm text-gray-600 mb-1 truncate">{vidangeInterventionChoiceSite?.nameSite}</div>
                        <div className="text-xs text-gray-500 mb-3">
                          Ce site a plusieurs interventions ouvertes (des records d'anciennes campagnes peuvent être restés ouverts).
                          Sélectionnez celle que cette vidange doit clôturer — la plus probable est pré-cochée.
                          Les obsolètes peuvent être annulées depuis le module Interventions.
                        </div>

                        {vidangeInterventionChoiceError && (
                          <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2 mb-3">
                            {vidangeInterventionChoiceError}
                          </div>
                        )}

                        <div className="max-h-[50vh] overflow-auto border border-gray-200 rounded-lg">
                          {(Array.isArray(vidangeInterventionChoiceItems) ? vidangeInterventionChoiceItems : []).map((it) => {
                            const checked = String(vidangeChosenIntervention?.id || '') === String(it?.id || '');
                            const badge = vidangeChoiceBadge(it?.plannedDate);
                            return (
                              <label
                                key={String(it?.id || '')}
                                className={`flex items-start gap-3 px-3 py-2 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${checked ? 'bg-sky-50' : ''}`}
                              >
                                <input
                                  type="radio"
                                  name="vidange_intervention_choice"
                                  checked={checked}
                                  onChange={() => setVidangeChosenIntervention(it)}
                                  className="mt-1"
                                />
                                <div className="flex-1">
                                  <div className="font-semibold text-gray-900 flex items-center gap-2 flex-wrap">
                                    <span>
                                      {String(it?.epvType || '').trim() || '-'}
                                      {' - '}
                                      {String(it?.plannedDate || '').slice(0, 10) || '-'}
                                    </span>
                                    {badge && (
                                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${badge.cls}`}>
                                        {badge.label}
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-xs text-gray-600">
                                    Statut: {String(it?.status || '').trim() || '-'}
                                  </div>
                                </div>
                              </label>
                            );
                          })}
                          {(Array.isArray(vidangeInterventionChoiceItems) ? vidangeInterventionChoiceItems : []).length === 0 && (
                            <div className="px-3 py-3 text-sm text-gray-600">Aucune intervention à afficher.</div>
                          )}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2 mt-4">
                          <button
                            type="button"
                            onClick={() => {
                              setVidangeInterventionChoiceOpen(false);
                              setVidangeInterventionChoiceSite(null);
                              setVidangeInterventionChoiceItems([]);
                              setVidangeInterventionChoiceError('');
                              setVidangeChosenIntervention(null);
                            }}
                            className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 font-semibold"
                          >
                            Annuler
                          </button>
                          <button
                            type="button"
                            disabled={vidangeInterventionChoiceBusy}
                            onClick={() => {
                              const site = vidangeInterventionChoiceSite;
                              const chosen = vidangeChosenIntervention;
                              const id = String(chosen?.id || '').trim();
                              if (!id) {
                                setVidangeInterventionChoiceError('Veuillez sélectionner une intervention.');
                                return;
                              }
                              setVidangeInterventionChoiceOpen(false);
                              setVidangeInterventionChoiceSite(null);
                              setVidangeInterventionChoiceItems([]);
                              setVidangeInterventionChoiceError('');
                              if (showEditForm && String(editSiteFormMode || '') === 'vidange' && String(selectedSite?.id || '') === String(site?.id || '')) {
                                setVidangeChosenIntervention(chosen);
                                return;
                              }
                              openVidangeFormForSite(site, chosen);
                            }}
                            className={`px-4 py-2 rounded-lg font-semibold ${vidangeInterventionChoiceBusy ? 'bg-emerald-300 text-white cursor-not-allowed' : 'bg-emerald-600 text-white hover:bg-emerald-700'}`}
                          >
                            Continuer
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 mb-4 md:mb-6">
                    <DashboardHeader
                      dashboardMonth={dashboardMonth}
                      onDashboardMonthChange={setDashboardMonth}
                      filterPmDate={filterPmDate}
                      onFilterPmDateChange={setFilterPmDate}
                      onRefresh={async () => {
                        try {
                          await loadData();
                        } catch {
                          // ignore
                        }
                        try {
                          await loadFicheHistory();
                        } catch {
                          // ignore
                        }
                      }}
                      canExportExcel={canExportExcel}
                      dashboardZone={dashboardZone}
                      onDashboardZoneChange={setDashboardZone}
                      showZoneFilter={showZoneFilter}
                    />
                  </div>
                </>
              )}

          {!isWarehouse && (!filterUrgency || filterUrgency.length === 0) && !filterPmDate &&
            (() => {
              const { plannedEvents, remainingEvents, doneByPlannedDate, contractOk, contractOver } = computeDashboardData(dashboardMonth);

              return (
                <DashboardKpiGrid
                  contractOk={contractOk}
                  contractOver={contractOver}
                  plannedEvents={plannedEvents}
                  remainingEvents={remainingEvents}
                  doneByPlannedDate={doneByPlannedDate}
                  onOpenDetails={(title, kind, items) =>
                    setDashboardDetails({ open: true, title, kind, items })
                  }
                />
              );
            })()}
        </div>

        {!isWarehouse && (
          <DashboardDetailsModal
            open={dashboardDetails.open}
            title={dashboardDetails.title}
            kind={dashboardDetails.kind}
            items={dashboardDetails.items}
            isAdmin={isAdmin}
            canExportExcel={canExportExcel}
            exportBusy={exportBusy}
            onClose={() => setDashboardDetails({ open: false, title: '', kind: '', items: [] })}
            onExportExcel={handleExportDashboardDetailsExcel}
            formatDate={formatDate}
            isVidangeOver3Months={isVidangeOver3Months}
            siteMap={sitesMapById}
            onVidangeBadgeClick={(site) => setVidangeInfoSite(site)}
          />
        )}

        <AccountModal
          open={showAccountModal}
          email={authUser?.email || ''}
          accountForm={accountForm}
          onChange={(next) => {
            setAccountForm(next);
            setAccountError('');
          }}
          accountError={accountError}
          accountSaving={accountSaving}
          onClose={() => {
            setShowAccountModal(false);
            setAccountForm({ password: '', confirm: '' });
            setAccountError('');
          }}
          onSave={() => {
            (async () => {
              try {
                if (accountSaving) return;
                const password = String(accountForm.password || '');
                const confirm = String(accountForm.confirm || '');
                if (!password) {
                  setAccountError('Veuillez saisir un mot de passe.');
                  return;
                }
                if (password.length < 6) {
                  setAccountError('Mot de passe trop court (min 6 caractères).');
                  return;
                }
                if (password !== confirm) {
                  setAccountError('Les mots de passe ne correspondent pas.');
                  return;
                }
                setAccountSaving(true);
                setAccountError('');
                await apiFetchJson('/api/auth/change-password', {
                  method: 'POST',
                  body: JSON.stringify({ password })
                });
                setShowAccountModal(false);
                setAccountForm({ password: '', confirm: '' });
                setAccountError('');
                alert('✅ Mot de passe mis à jour.');
              } catch (e) {
                setAccountError(e?.message || 'Erreur serveur.');
              } finally {
                setAccountSaving(false);
              }
            })();
          }}
        />

        <UsersModal
          open={showUsersModal}
          users={users}
          userForm={userForm}
          userFormId={userFormId}
          userFormError={userFormError}
          onClose={() => {
            setShowUsersModal(false);
            resetUserForm();
          }}
          onEditUser={handleEditUser}
          onDeleteUser={handleDeleteUser}
          onChangeUserForm={(next) => {
            setUserForm(next);
            setUserFormError('');
          }}
          onSave={handleSaveUser}
          onReset={resetUserForm}
        />

      {(isAdmin || isManager) && (    
        <PresenceModal
          open={showPresenceModal}
          isAdmin={isAdmin || isManager}
          presenceTab={presenceTab}
          onSelectSessions={() => setPresenceTab('history')}
          onSelectHistory={async () => {
            setPresenceTab('history');
            try {
              await loadAuditLogs();
            } catch {
              // ignore
            }
          }}
          users={users}
          auditUserId={auditUserId}
          onAuditUserIdChange={setAuditUserId}
          auditFrom={auditFrom}
          onAuditFromChange={setAuditFrom}
          auditTo={auditTo}
          onAuditToChange={setAuditTo}
          auditQuery={auditQuery}
          onAuditQueryChange={setAuditQuery}
          auditError={auditError}
          auditBusy={auditBusy}
          auditLogs={auditLogs}
          onSearchAudit={loadAuditLogs}
          onExportAuditExcel={handleExportAuditExcel}
          exportBusy={exportBusy}
          presenceSessions={presenceSessions}
          onClose={() => setShowPresenceModal(false)}
        />
      )}

        <ResetConfirmModal
          open={showResetConfirm}
          onResetVidanges={() => handleResetData({ includePm: false })}
          onResetAll={() => handleResetData({ includePm: true })}
          onSetNextTicket={handleSetNextTicketNumber}
          onCancel={() => setShowResetConfirm(false)}
        />

        {showWarehouseProcess && (
          <div className="fixed inset-0 bg-indigo-900/35 flex items-center justify-center z-50 p-0 sm:p-4">
            <div className="bg-white shadow-xl w-full overflow-hidden flex flex-col h-[100svh] max-w-none max-h-[100svh] rounded-none sm:h-auto sm:max-w-6xl sm:max-h-[92vh] sm:rounded-xl">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 p-4 border-b bg-gradient-to-r from-indigo-600 via-sky-600 to-indigo-800 text-white">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Activity size={24} />
                  Fiches process (magasin)
                </h2>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setShowWarehouseProcess(false)}
                    className="hover:bg-white/10 p-2 rounded"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-6 overflow-y-auto flex-1">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 items-start">
                    <div className="flex flex-col w-full min-w-0">
                      <span className="text-xs text-gray-600 mb-1">Recherche</span>
                      <input
                        type="text"
                        value={warehouseProcessQuery}
                        onChange={(e) => setWarehouseProcessQuery(e.target.value)}
                        placeholder="Ticket / site"
                        className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full min-w-0"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full min-w-0">
                      <div className="flex flex-col w-full min-w-0">
                        <span className="text-xs text-gray-600 mb-1">Du</span>
                        <input
                          type="date"
                          value={warehouseProcessDateFrom}
                          onChange={(e) => setWarehouseProcessDateFrom(e.target.value)}
                          className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full min-w-0"
                        />
                      </div>
                      <div className="flex flex-col w-full min-w-0">
                        <span className="text-xs text-gray-600 mb-1">Au</span>
                        <input
                          type="date"
                          value={warehouseProcessDateTo}
                          onChange={(e) => setWarehouseProcessDateTo(e.target.value)}
                          className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full min-w-0"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col w-full min-w-0">
                      <span className="text-xs text-gray-600 mb-1">Statut</span>
                      <select
                        value={warehouseProcessStatus}
                        onChange={(e) => setWarehouseProcessStatus(e.target.value)}
                        className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full"
                      >
                        <option value="all">Tous</option>
                        <option value="pending">Contrôle magasin en attente</option>
                        <option value="finalized">Fiche finalisée</option>
                      </select>
                    </div>

                    <div className="flex flex-col w-full min-w-0">
                      <span className="text-xs text-gray-600 mb-1">Tri</span>
                      <select
                        value={warehouseProcessSort}
                        onChange={(e) => setWarehouseProcessSort(e.target.value)}
                        className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full"
                      >
                        <option value="newest">Plus récent</option>
                        <option value="oldest">Plus ancien</option>
                        <option value="ticket">Ticket (A→Z)</option>
                      </select>
                    </div>
                  </div>

                  <div className="text-xs text-gray-600 mt-3 flex justify-between">
                    <span>
                      À traiter: <strong>{warehouseProcessCount}</strong>
                    </span>
                    <button
                      onClick={() => {
                        setWarehouseProcessQuery('');
                        setWarehouseProcessDateFrom('');
                        setWarehouseProcessDateTo('');
                        setWarehouseProcessStatus('all');
                        setWarehouseProcessSort('newest');
                      }}
                      className="text-amber-700 hover:underline"
                    >
                      Réinitialiser
                    </button>
                  </div>
                </div>

                {(() => {
                  const listAll = (Array.isArray(ficheHistory) ? ficheHistory : []).filter(
                    (f) => f && (isWarehousePendingFiche(f) || isWarehouseFinalizedFiche(f))
                  );

                  const q = String(warehouseProcessQuery || '').trim().toLowerCase();
                  const from = String(warehouseProcessDateFrom || '').slice(0, 10);
                  const to = String(warehouseProcessDateTo || '').slice(0, 10);
                  const st = String(warehouseProcessStatus || 'all');

                  const listFiltered = listAll.filter((f) => {
                    if (!f) return false;
                    if (st === 'pending' && !isWarehousePendingFiche(f)) return false;
                    if (st === 'finalized' && !isWarehouseFinalizedFiche(f)) return false;

                    const dg = String(f.dateGenerated || '').slice(0, 10);
                    if (from && dg && dg < from) return false;
                    if (to && dg && dg > to) return false;

                    if (q) {
                      const hay = `${String(f.ticketNumber || '')} ${String(f.siteName || '')}`.toLowerCase();
                      if (!hay.includes(q)) return false;
                    }
                    return true;
                  });

                  const list = (() => {
                    if (warehouseProcessSort === 'oldest') {
                      return [...listFiltered].sort((a, b) =>
                        String(a.updatedAt || a.dateGenerated || '').localeCompare(String(b.updatedAt || b.dateGenerated || ''))
                      );
                    }
                    if (warehouseProcessSort === 'ticket') {
                      return [...listFiltered].sort((a, b) =>
                        String(a.ticketNumber || '').localeCompare(String(b.ticketNumber || ''))
                      );
                    }
                    return [...listFiltered].sort((a, b) =>
                      String(b.updatedAt || b.dateGenerated || '').localeCompare(String(a.updatedAt || a.dateGenerated || ''))
                    );
                  })();

                  if (list.length === 0) {
                    return (
                      <div className="text-center py-12 text-gray-500">
                        <Activity size={48} className="mx-auto mb-4 text-gray-300" />
                        <p className="text-lg font-semibold">Aucune fiche à traiter</p>
                        <p className="text-sm mt-2">Aucune fiche ne correspond aux filtres actuels</p>
                      </div>
                    );
                  }

                  return (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                      {list.map((fiche) => (
                        <div key={fiche.id} className="border-2 rounded-lg p-4 bg-white border-gray-200">
                          <div className="flex flex-col gap-2 mb-3">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                              <div className="min-w-0">
                                <div className="font-bold text-lg text-gray-800 truncate">{fiche.ticketNumber || '-'}</div>
                                <div className="text-sm text-gray-600 truncate">{fiche.siteName}</div>
                              </div>
                              <span
                                className={`px-3 py-1 rounded-full text-sm font-semibold self-start ${
                                  isWarehouseFinalizedFiche(fiche) ? 'bg-emerald-700 text-white' : 'bg-amber-500 text-white'
                                }`}
                              >
                                {isWarehouseFinalizedFiche(fiche) ? 'Fiche finalisée' : 'Contrôle magasin en attente'}
                              </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700">
                              <div>
                                <span className="text-gray-500">Date génération:</span>{' '}
                                <span className="font-semibold">{fiche.dateGenerated ? formatDate(fiche.dateGenerated) : '-'}</span>
                              </div>
                              <div>
                                <span className="text-gray-500">Dernière maj:</span>{' '}
                                <span className="font-semibold">{fiche.updatedAt ? formatDate(fiche.updatedAt) : '-'}</span>
                              </div>
                            </div>

                            <div className="text-xs text-gray-700">
                              <div>
                                Filtre à air GE:{' '}
                                <span className="font-semibold">
                                  {fiche.warehouseAirFilterOk === true ? '✅ OK' : fiche.warehouseAirFilterOk === false ? '❌ NON' : '-'}
                                </span>
                              </div>
                              <div>
                                05L LdR:{' '}
                                <span className="font-semibold">
                                  {fiche.warehouseCoolant5lOk === true ? '✅ OK' : fiche.warehouseCoolant5lOk === false ? '❌ NON' : '-'}
                                </span>
                              </div>
                              {fiche.warehouseFinalizedAt && (
                                <div>
                                  Finalisée le:{' '}
                                  <span className="font-semibold">{new Date(fiche.warehouseFinalizedAt).toLocaleString('fr-FR')}</span>
                                </div>
                              )}
                            </div>
                          </div>

                           <button
                            type="button"
                            onClick={() => handleOpenFicheFromWarehouseProcess(fiche)}
                            className="w-full bg-slate-800 text-white py-2 rounded-lg hover:bg-slate-900 font-semibold"
                          >
                            Ouvrir
                          </button>  

                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>

              <div className="p-3 border-t bg-white" />
            </div>
          </div>
        )}

        {!isWarehouse && showWarehouseReturns && (
          <div className="fixed inset-0 bg-indigo-900/35 flex items-center justify-center z-50 p-0 sm:p-4">
            <div className="bg-white shadow-xl w-full overflow-hidden flex flex-col h-[100svh] max-w-none max-h-[100svh] rounded-none sm:h-auto sm:max-w-6xl sm:max-h-[92vh] sm:rounded-xl">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 p-4 border-b bg-gradient-to-r from-indigo-600 via-sky-600 to-indigo-800 text-white">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Activity size={24} />
                  Retour Magasinier
                </h2>

                <div className="flex items-center gap-3">
                  {canWarehouseRevoke && (
                    <button
                      type="button"
                      onClick={() => {
                        setWarehouseRevokeQuery('');
                        setWarehouseRevokeDateFrom('');
                        setWarehouseRevokeDateTo('');
                        setWarehouseRevokeSort('newest');
                        setWarehouseRevokeBusyId('');
                        setWarehouseRevokeOpen(true);
                      }}
                      className="hover:bg-white/10 px-3 py-2 rounded font-semibold"
                    >
                      Révocation
                    </button>
                  )}

                  <button
                    onClick={() => {
                      setWarehouseRevokeOpen(false);
                      setShowWarehouseReturns(false);
                    }}
                    className="hover:bg-white/10 p-2 rounded"
                  >
                    <X size={20} />
                  </button>
                </div>

              </div>

              {warehouseRevokeOpen && (
                <div className="fixed inset-0 z-[60] bg-black/40 flex items-center justify-center p-2 sm:p-4">
                  <div className="bg-white w-full max-w-[95vw] lg:max-w-7xl xl:max-w-[90vw] rounded-xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[92vh]">
                    <div className="flex items-center justify-between gap-3 p-4 border-b bg-slate-900 text-white">
                      <div className="text-lg font-bold">Révocation fiches magasin</div>
                      <button
                        type="button"
                        onClick={() => setWarehouseRevokeOpen(false)}
                        className="hover:bg-white/10 p-2 rounded"
                      >
                        <X size={20} />
                      </button>
                    </div>

                    <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-white">
                      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 items-start">
                          <div className="flex flex-col w-full min-w-0">
                            <span className="text-xs text-gray-600 mb-1">Recherche</span>
                            <input
                              type="text"
                              value={warehouseRevokeQuery}
                              onChange={(e) => setWarehouseRevokeQuery(e.target.value)}
                              placeholder="Ticket / site"
                              className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full min-w-0"
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full min-w-0">
                            <div className="flex flex-col w-full min-w-0">
                              <span className="text-xs text-gray-600 mb-1">Du</span>
                              <input
                                type="date"
                                value={warehouseRevokeDateFrom}
                                onChange={(e) => setWarehouseRevokeDateFrom(e.target.value)}
                                className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full min-w-0"
                              />
                            </div>
                            <div className="flex flex-col w-full min-w-0">
                              <span className="text-xs text-gray-600 mb-1">Au</span>
                              <input
                                type="date"
                                value={warehouseRevokeDateTo}
                                onChange={(e) => setWarehouseRevokeDateTo(e.target.value)}
                                className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full min-w-0"
                              />
                            </div>
                          </div>

                          <div className="flex flex-col w-full min-w-0">
                            <span className="text-xs text-gray-600 mb-1">Statut</span>
                            <div className="border border-gray-200 bg-white rounded-lg px-3 py-2 text-sm font-semibold text-gray-800">
                              Contrôle magasin en attente
                            </div>
                          </div>

                          <div className="flex flex-col w-full min-w-0">
                            <span className="text-xs text-gray-600 mb-1">Tri</span>
                            <select
                              value={warehouseRevokeSort}
                              onChange={(e) => setWarehouseRevokeSort(e.target.value)}
                              className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full"
                            >
                              <option value="newest">Plus récent</option>
                              <option value="oldest">Plus ancien</option>
                              <option value="ticket">Ticket (A→Z)</option>
                            </select>
                          </div>
                        </div>

                        <div className="text-xs text-gray-600 mt-3 flex justify-between">
                          <span />
                          <button
                            type="button"
                            onClick={() => {
                              setWarehouseRevokeQuery('');
                              setWarehouseRevokeDateFrom('');
                              setWarehouseRevokeDateTo('');
                              setWarehouseRevokeSort('newest');
                            }}
                            className="text-amber-700 hover:underline"
                          >
                            Réinitialiser
                          </button>
                        </div>
                      </div>

                      {(() => {
                        const listAll = (Array.isArray(ficheHistory) ? ficheHistory : [])
                          .filter((f) => f && isWarehousePendingFiche(f))
                          .filter((f) => !managerZoneLock || String(f?.zone || '').trim() === managerZoneLock);

                        const q = String(warehouseRevokeQuery || '').trim().toLowerCase();
                        const from = String(warehouseRevokeDateFrom || '').slice(0, 10);
                        const to = String(warehouseRevokeDateTo || '').slice(0, 10);

                        const listFiltered = listAll.filter((f) => {
                          const dg = String(f.dateGenerated || '').slice(0, 10);
                          if (from && dg && dg < from) return false;
                          if (to && dg && dg > to) return false;

                          if (q) {
                            const hay = `${String(f.ticketNumber || '')} ${String(f.siteName || '')}`.toLowerCase();
                            if (!hay.includes(q)) return false;
                          }
                          return true;
                        });

                        const list = (() => {
                          if (warehouseRevokeSort === 'oldest') {
                            return [...listFiltered].sort((a, b) =>
                              String(a.updatedAt || a.dateGenerated || '').localeCompare(String(b.updatedAt || b.dateGenerated || ''))
                            );
                          }
                          if (warehouseRevokeSort === 'ticket') {
                            return [...listFiltered].sort((a, b) =>
                              String(a.ticketNumber || '').localeCompare(String(b.ticketNumber || ''))
                            );
                          }
                          return [...listFiltered].sort((a, b) =>
                            String(b.updatedAt || b.dateGenerated || '').localeCompare(String(a.updatedAt || a.dateGenerated || ''))
                          );
                        })();

                        if (list.length === 0) {
                          return <div className="text-center py-10 text-gray-500 font-semibold">Aucune fiche à révoquer</div>;
                        }

                        return (
                          <div id="revoke-fiches-grid" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 bg-white p-2">
                            {list.map((fiche) => (
                              <div key={fiche.id} className="border-2 rounded-lg p-4 bg-white border-gray-200">
                                <div className="flex flex-col gap-2 mb-3">
                                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                                    <div className="min-w-0">
                                      <div className="font-bold text-lg text-gray-800 truncate">{fiche.ticketNumber || '-'}</div>
                                      <div className="text-sm text-gray-600 truncate">{fiche.siteName}</div>
                                    </div>
                                    <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-indigo-700 text-white inline-flex items-center justify-center text-center leading-none self-start h-fit min-h-[28px]">
                                      Contrôle magasin en attente
                                    </span>
                                  </div>

                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700">
                                    <div>
                                      <span className="text-gray-500">Date génération:</span>{' '}
                                      <span className="font-semibold">{fiche.dateGenerated ? formatDate(fiche.dateGenerated) : '-'}</span>
                                    </div>
                                    <div>
                                      <span className="text-gray-500">Dernière maj:</span>{' '}
                                      <span className="font-semibold">{fiche.updatedAt ? formatDate(fiche.updatedAt) : '-'}</span>
                                    </div>
                                  </div>
                                </div>

                                <button
                                  type="button"
                                  disabled={warehouseRevokeBusyId === String(fiche.id)}
                                  onClick={async () => {
                                    const ok = window.confirm(
                                      `Révoquer cette fiche ?\n\nTicket: ${String(fiche.ticketNumber || '-')}\nSite: ${String(fiche.siteName || '-')}`
                                    );
                                    if (!ok) return;
                                    await handleRevokeSendToWarehouse({ ficheId: fiche.id });
                                  }}
                                  className="w-full bg-red-700 text-white py-2.5 rounded-lg hover:bg-red-800 font-bold disabled:bg-red-300 inline-flex items-center justify-center text-center leading-none min-h-[42px]"
                                >
                                  {warehouseRevokeBusyId === String(fiche.id) ? 'Annulation...' : 'Annuler la fiche'}
                                </button>
                              </div>
                            ))}
                          </div>
                        );
                      })()}
                    </div>

                    <div className="p-3 border-t bg-slate-50 flex justify-end gap-2.5">
                      <button
                        type="button"
                        disabled={shareRevokeBusy}
                        onClick={handleShareRevokePlanning}
                        className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 font-semibold flex items-center gap-1.5 transition-colors disabled:bg-teal-300"
                      >
                        <Share2 size={18} />
                        {shareRevokeBusy ? 'Génération...' : 'Partager planning'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setWarehouseRevokeOpen(false)}
                        className="bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-900 font-semibold transition-colors"
                      >
                        Fermer
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="p-4 sm:p-6 overflow-y-auto flex-1">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 items-start">
                    <div className="flex flex-col w-full min-w-0">
                      <span className="text-xs text-gray-600 mb-1">Recherche</span>
                      <input
                        type="text"
                        value={warehouseReturnsQuery}
                        onChange={(e) => setWarehouseReturnsQuery(e.target.value)}
                        placeholder="Ticket / site"
                        className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full min-w-0"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full min-w-0">
                      <div className="flex flex-col w-full min-w-0">
                        <span className="text-xs text-gray-600 mb-1">Du</span>
                        <input
                          type="date"
                          value={warehouseReturnsDateFrom}
                          onChange={(e) => setWarehouseReturnsDateFrom(e.target.value)}
                          className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full min-w-0"
                        />
                      </div>
                      <div className="flex flex-col w-full min-w-0">
                        <span className="text-xs text-gray-600 mb-1">Au</span>
                        <input
                          type="date"
                          value={warehouseReturnsDateTo}
                          onChange={(e) => setWarehouseReturnsDateTo(e.target.value)}
                          className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full min-w-0"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col w-full min-w-0">
                      <span className="text-xs text-gray-600 mb-1">Statut</span>
                      <div className="border border-gray-200 bg-white rounded-lg px-3 py-2 text-sm font-semibold text-gray-800">
                        Fiche finalisée
                      </div>
                    </div>

                    <div className="flex flex-col w-full min-w-0">
                      <span className="text-xs text-gray-600 mb-1">Tri</span>
                      <select
                        value={warehouseReturnsSort}
                        onChange={(e) => setWarehouseReturnsSort(e.target.value)}
                        className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full"
                      >
                        <option value="newest">Plus récent</option>
                        <option value="oldest">Plus ancien</option>
                        <option value="ticket">Ticket (A→Z)</option>
                      </select>
                    </div>
                  </div>

                  <div className="text-xs text-gray-600 mt-3 flex justify-between">
                    <span>
                      À finaliser: <strong>{warehouseReturnsCount}</strong>
                    </span>
                    <button
                      onClick={() => {
                        setWarehouseReturnsQuery('');
                        setWarehouseReturnsDateFrom('');
                        setWarehouseReturnsDateTo('');
                        setWarehouseReturnsSort('newest');
                      }}
                      className="text-amber-700 hover:underline"
                    >
                      Réinitialiser
                    </button>
                  </div>
                </div>

                {(() => {
                  const listAll = (Array.isArray(ficheHistory) ? ficheHistory : [])
                    .filter((f) => f && isWarehouseFinalizedFiche(f))
                    .filter((f) => !managerZoneLock || String(f?.zone || '').trim() === managerZoneLock);

                  const q = String(warehouseReturnsQuery || '').trim().toLowerCase();
                  const from = String(warehouseReturnsDateFrom || '').slice(0, 10);
                  const to = String(warehouseReturnsDateTo || '').slice(0, 10);

                  const listFiltered = listAll.filter((f) => {
                    if (!f) return false;

                    const dg = String(f.dateGenerated || '').slice(0, 10);
                    if (from && dg && dg < from) return false;
                    if (to && dg && dg > to) return false;

                    if (q) {
                      const hay = `${String(f.ticketNumber || '')} ${String(f.siteName || '')}`.toLowerCase();
                      if (!hay.includes(q)) return false;
                    }
                    return true;
                  });

                  const list = (() => {
                    if (warehouseReturnsSort === 'oldest') {
                      return [...listFiltered].sort((a, b) =>
                        String(a.updatedAt || a.dateGenerated || '').localeCompare(String(b.updatedAt || b.dateGenerated || ''))
                      );
                    }
                    if (warehouseReturnsSort === 'ticket') {
                      return [...listFiltered].sort((a, b) =>
                        String(a.ticketNumber || '').localeCompare(String(b.ticketNumber || ''))
                      );
                    }
                    return [...listFiltered].sort((a, b) =>
                      String(b.updatedAt || b.dateGenerated || '').localeCompare(String(a.updatedAt || a.dateGenerated || ''))
                    );
                  })();

                  if (list.length === 0) {
                    return (
                      <div className="text-center py-12 text-gray-500">
                        <Activity size={48} className="mx-auto mb-4 text-gray-300" />
                        <p className="text-lg font-semibold">Aucune fiche renvoyée</p>
                        <p className="text-sm mt-2">Aucune fiche ne correspond aux filtres actuels</p>
                      </div>
                    );
                  }

                  return (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                      {list.map((fiche) => (
                        <div key={fiche.id} className="border-2 rounded-lg p-4 bg-white border-gray-200">
                          <div className="flex flex-col gap-2 mb-3">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                              <div className="min-w-0">
                                <div className="font-bold text-lg text-gray-800 truncate">{fiche.ticketNumber || '-'}</div>
                                <div className="text-sm text-gray-600 truncate">{fiche.siteName}</div>
                              </div>
                              <span className="px-3 py-1 rounded-full text-sm font-semibold self-start bg-emerald-700 text-white">
                                Fiche finalisée
                              </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700">
                              <div>
                                <span className="text-gray-500">Date génération:</span>{' '}
                                <span className="font-semibold">{fiche.dateGenerated ? formatDate(fiche.dateGenerated) : '-'}</span>
                              </div>
                              <div>
                                <span className="text-gray-500">Dernière maj:</span>{' '}
                                <span className="font-semibold">{fiche.updatedAt ? formatDate(fiche.updatedAt) : '-'}</span>
                              </div>
                            </div>

                            <div className="text-xs text-gray-700">
                              <div>
                                Filtre à air GE:{' '}
                                <span className="font-semibold">
                                  {fiche.warehouseAirFilterOk === true ? '✅ OK' : fiche.warehouseAirFilterOk === false ? '❌ NON' : '-'}
                                </span>
                              </div>
                              <div>
                                05L LdR:{' '}
                                <span className="font-semibold">
                                  {fiche.warehouseCoolant5lOk === true ? '✅ OK' : fiche.warehouseCoolant5lOk === false ? '❌ NON' : '-'}
                                </span>
                              </div>
                              <div>
                                Finalisée par:{' '}
                                <span className="font-semibold">{fiche.warehouseFinalizedBy || '-'}</span>
                              </div>
                              <div>
                                Date finalisation:{' '}
                                <span className="font-semibold">{fiche.warehouseFinalizedAt ? new Date(fiche.warehouseFinalizedAt).toLocaleString('fr-FR') : '-'}</span>
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleOpenFicheFromWarehouseReturnsReadonly(fiche)}
                            className="w-full bg-slate-800 text-white py-2 rounded-lg hover:bg-slate-900 font-semibold"
                          >
                            Ouvrir
                          </button>
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>

              <div className="p-3 border-t bg-white" />
            </div>
          </div>
        )}

        <HistoryModal
          open={showHistory}
          onClose={() => setShowHistory(false)}
          onOpenFiche={handleOpenFicheFromHistory}
          onTriggerIntervention={handleTriggerInterventionFromHistory}
          onSendToWarehouse={handleSendToWarehouse}
          canSendToWarehouse={Boolean(isAdmin || isAnyManager)}
          allowedStatuses={isWarehouse ? ['Contrôle magasin', 'En attente', 'Effectuée'] : ['En attente', 'Effectuée']}
          historyQuery={historyQuery}
          setHistoryQuery={setHistoryQuery}
          historyDateFrom={historyDateFrom}
          setHistoryDateFrom={setHistoryDateFrom}
          historyDateTo={historyDateTo}
          setHistoryDateTo={setHistoryDateTo}
          historyStatus={historyStatus}
          setHistoryStatus={setHistoryStatus}
          historyInterventionStatus={historyInterventionStatus}
          setHistoryInterventionStatus={setHistoryInterventionStatus}
          historySort={historySort}
          setHistorySort={setHistorySort}
          historyZone={historyZone}
          setHistoryZone={setHistoryZone}
          showZoneFilter={showZoneFilter}
          ficheHistory={ficheHistory}
          filteredFicheHistory={filteredFicheHistory}
          canMarkCompleted={canMarkCompleted}
          handleMarkAsCompleted={handleMarkAsCompleted}
          isViewer={Boolean(isViewer || isWarehouse)}
          isAdmin={isAdmin}
          formatDate={formatDate}
        />

        <AirFilterHistoryModal
          open={showAirFilterHistory}
          onClose={() => setShowAirFilterHistory(false)}
          busy={Boolean(ficheHistoryBusy)}
          onRefresh={loadFicheHistory}
          ficheHistory={managerZoneLock ? ficheHistory.filter((f) => String(f?.zone || '').trim() === managerZoneLock) : ficheHistory}
          sites={managerZoneLock ? sites.filter((s) => String(s?.zone || '').trim() === managerZoneLock) : sites}
          formatDate={formatDate}
        />

        <StockConsumablesModal
          open={showStockConsumables}
          onClose={() => setShowStockConsumables(false)}
          busy={stockBusy}
          onRefresh={loadStockMovements}
          movements={stockMovements}
          stock={stockSummary}
          stockByGen={stockByGen}
          generatorTypes={stockGeneratorTypes}
          sites={managerZoneLock ? sites.filter((s) => String(s?.zone || '').trim() === managerZoneLock) : sites}
          scopeZone={stockScopeZone}
          canManage={Boolean(isWarehouse || isAdmin || canManagerVidangeActions)}
          canAllZones={Boolean(isWarehouse || isSuperAdmin || isManagerBzvPool)}
          onCreateMovement={handleCreateStockMovement}
          onDeleteMovement={handleDeleteStockMovement}
          formatDate={formatDate}
        />

        <HtcWarehouseModal
          open={showHtcWarehouse}
          onClose={() => setShowHtcWarehouse(false)}
          apiFetchJson={apiFetchJson}
          isManager={isWarehouse || isAdmin}
          sites={sites.filter((s) => String(s?.zone || 'BZV/POOL').trim().toUpperCase() === 'BZV/POOL')}
          initialTab={htcInitialTab}
          initialStockLoc={htcInitialStockLoc}
          initialStockFilter={htcInitialStockFilter}
          initialMovementType={htcInitialMovementType}
        />

        <DeleteSiteConfirmModal
          site={showDeleteConfirm ? siteToDelete : null}
          isAdmin={isAdmin}
          onConfirm={handleDeleteSite}
          onCancel={() => {
            setShowDeleteConfirm(false);
            setSiteToDelete(null);
          }}
        />

        {isTechnician ? (
          <TechnicianCalendarModal
            open={showCalendar}
            isTechnician={isTechnician}
            techCalendarMonth={techCalendarMonth}
            setTechCalendarMonth={setTechCalendarMonth}
            techSelectedDate={techSelectedDate}
            setTechSelectedDate={setTechSelectedDate}
            techSelectedDayEvents={techSelectedDayEvents}
            setTechSelectedDayEvents={setTechSelectedDayEvents}
            showTechDayDetailsModal={showTechDayDetailsModal}
            setShowTechDayDetailsModal={setShowTechDayDetailsModal}
            getTechCalendarEventsForDay={getTechCalendarEventsForDay}
            techCalendarPmTypeLabel={techCalendarPmTypeLabel}
            formatDate={formatDate}
            getDaysUntil={getDaysUntil}
            calendarHolidaySet={calendarHolidaySet}
            onClose={() => setShowCalendar(false)}
          />
        ) : (
          <CalendarModal
            showCalendar={showCalendar}
            appVersion={APP_VERSION}
            authUser={authUser}
            isTechnician={isTechnician}
            setShowCalendar={setShowCalendar}
            currentMonth={currentMonth}
            setCurrentMonth={setCurrentMonth}
            isAdmin={isAdmin}
            sites={calendarFilteredSites}
            calendarZone={calendarZone}
            setCalendarZone={setCalendarZone}
            showZoneFilter={showZoneFilter}
            calendarSendTechUserId={calendarSendTechUserId}
            setCalendarSendTechUserId={setCalendarSendTechUserId}
            users={users}
            usersBusy={usersBusy}
            usersError={usersError}
            refreshUsers={refreshUsers}
            canExportExcel={canExportExcel}
            handleExportCalendarMonthExcel={handleExportCalendarMonthExcel}
            exportBusy={exportBusy}
            getEventsForDay={getEventsForDay}
            getDaysUntil={getDaysUntil}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            setSelectedDayEvents={setSelectedDayEvents}
            setShowDayDetailsModal={setShowDayDetailsModal}
            isViewer={isViewer}
            isSuperAdmin={isSuperAdmin}
            calendarHolidaySet={calendarHolidaySet}
            calendarHolidays={calendarHolidays}
            calendarHolidaysBusy={calendarHolidaysBusy}
            calendarHolidaysError={calendarHolidaysError}
            refreshCalendarHolidays={() => {
              const years = new Set([calendarYear]);
              const mm = String(techCalendarMonth || '').trim().match(/^(\d{4})-(\d{2})$/);
              if (mm) {
                const y = Number(mm[1]);
                if (Number.isFinite(y) && y >= 1970) years.add(y);
              }
              return loadCalendarHolidays(Array.from(years));
            }}
            onAddHoliday={handleAddCalendarHoliday}
            onDeleteHoliday={handleDeleteCalendarHoliday}
          />
        )}

        <DayDetailsModal
          open={showDayDetailsModal}
          selectedDate={selectedDate}
          selectedDayEvents={selectedDayEvents}
          setSelectedDayEvents={setSelectedDayEvents}
          isAdmin={isAdmin}
          canExportExcel={canExportExcel}
          canGenerateFiche={canGenerateFiche}
          exportBusy={exportBusy}
          handleExportSelectedDayExcel={handleExportSelectedDayExcel}
          startBatchFicheGeneration={startBatchFicheGeneration}
          formatDate={formatDate}
          getDaysUntil={getDaysUntil}
          onClose={() => {
            setShowDayDetailsModal(false);
          }}
        />

        <SuperAdminFicheChoiceModal
          open={superAdminFicheChoiceOpen}
          onClose={() => {
            setSuperAdminFicheChoiceOpen(false);
            setSuperAdminFicheChoiceSite(null);
          }}
          onSendToWarehouse={() => {
            const s = superAdminFicheChoiceSite;
            setSuperAdminFicheChoiceOpen(false);
            setSuperAdminFicheChoiceSite(null);
            if (s) handleGenerateFiche(s);
          }}
          onSelfCheck={() => {
            const s = superAdminFicheChoiceSite;
            setSuperAdminFicheChoiceOpen(false);
            setSuperAdminFicheChoiceSite(null);
            if (s) handleGenerateFiche(s, { forceWarehouseReturns: true });
          }}
          busy={superAdminFicheChoiceBusy}
          summary={superAdminFicheChoiceSummary}
        />

        <UploadBannerModal
          open={showBannerUpload}
          handleBannerUpload={handleBannerUpload}
          onCancel={() => {
            setShowBannerUpload(false);
            setBannerImage('');
          }}
        />

        <FicheModal
          open={showFicheModal}
          siteForFiche={siteForFiche}
          ficheHistory={ficheHistory}
          ficheId={ficheContext?.ficheId ? String(ficheContext.ficheId) : null}
          canWarehouse={Boolean(isWarehouse && ficheContext?.ficheId)}
          showWarehouseControls={Boolean(ficheOpenSource === 'warehouseReturns' || ficheOpenSource === 'warehouseProcess')}
          showFinalizeButton={Boolean(
            (ficheOpenSource === 'warehouseReturns' && !isWarehouse) ||
            (ficheOpenSource === 'warehouseProcess' && isWarehouse && activeFiche && String(activeFiche?.status || '').trim() !== 'Effectuée' && !isWarehouseFinalizedFiche(activeFiche))
          )}
          showWarehouseReopenButton={Boolean(
            (ficheOpenSource === 'warehouseProcess' && isWarehouse && activeFiche && String(activeFiche?.status || '').trim() !== 'Effectuée' && isWarehouseFinalizedFiche(activeFiche)) ||
            (ficheOpenSource === 'warehouseReturns' && !isWarehouse && canManagerVidangeActions && activeFiche && String(activeFiche?.status || '').trim() !== 'Effectuée' && isWarehouseFinalizedFiche(activeFiche))
          )}
          finalizeBusy={finalizeBusy}
          hideWarehouseSection={Boolean(ficheFlowMode === 'preSend')}
          showSendToWarehouseInObjet={Boolean(ficheFlowMode === 'preSend')}
          canSendToWarehouse={Boolean(isAdmin || isAnyManager)}
          onSendToWarehouse={handleSendToWarehouse}
          disableSignatureAutofetch={Boolean(ficheFlowMode === 'preSend')}
          onFinalizeFiche={handleFinalizeWarehouseReturn}
          onWarehouseReopen={handleWarehouseReopen}
          hideProcessButtons={Boolean(hideProcessButtonsOverride)}
          bannerImage={bannerImage}
          ticketNumber={ticketNumber}
          ticketLabel={ticketLabel}
          signatureTypedName={signatureTypedName}
          setSignatureTypedName={setSignatureTypedName}
          signatureDrawnPng={signatureDrawnPng}
          setSignatureDrawnPng={setSignatureDrawnPng}
          isBatchFiche={isBatchFiche}
          batchFicheIndex={batchFicheIndex}
          batchFicheSites={batchFicheSites}
          goBatchFiche={goBatchFiche}
          handlePrintFiche={handlePrintFiche}
          handleSaveFichePdf={handleSaveFichePdf}
          onReprintFiche={handleReprintFiche}
          showReprintButton={Boolean(
            activeFiche && isFinalizedFiche(activeFiche) &&
            String(activeFiche?.status || '').trim() !== 'Effectuée' &&
            (isWarehouse || canManagerVidangeActions)
          )}
          onCancelFiche={handleCancelFiche}
          showCancelButton={Boolean(
            activeFiche && isFinalizedFiche(activeFiche) &&
            String(activeFiche?.status || '').trim() !== 'Effectuée' &&
            (isWarehouse || canManagerVidangeActions)
          )}
          warehouseAirFilterOk={activeFiche?.warehouseAirFilterOk ?? null}
          warehouseCoolant5lOk={activeFiche?.warehouseCoolant5lOk ?? null}
          warehouseVentilationBeltOk={activeFiche?.warehouseVentilationBeltOk ?? null}
          warehouseReadOnly={Boolean(
            (ficheOpenSource === 'warehouseReturns' && warehouseReturnsOpenMode === 'readonly') ||
            (ficheOpenSource === 'warehouseProcess' && activeFiche && isWarehouseFinalizedFiche(activeFiche))
          )}
          onSaveWarehouseCheck={handleSaveWarehouseCheck}
          onSubmitWarehouseCheck={null}
          onClose={closeFicheModal}
          formatDate={formatDate}
        />

        <ColisKitsVidangesModal
          open={showColisKits}
          onClose={() => setShowColisKits(false)}
          users={users}
          sites={sites}
          ficheHistory={ficheHistory}
          onGenerate={handleColisKitsGenerate}
          generating={colisKitsGenerating}
          generateResult={colisKitsResult}
        />

          <PmModal
            showPm={showPm}
            appVersion={APP_VERSION}
            canUsePm={canUsePm}
            isViewer={isViewer}
            isAdmin={isAdmin}
            isManager={isAnyManager}
            managerZoneLock={managerZoneLock}
            setShowPm={setShowPm}
            setPmError={setPmError}
            setPmNotice={setPmNotice}
            pmMonth={pmMonth}
            setPmMonth={setPmMonth}
            refreshPmAll={refreshPmAll}
            pmBusy={pmBusy}
            handlePmExportExcel={handlePmExportExcel}
            pmReprogExportDate={pmReprogExportDate}
            setPmReprogExportDate={setPmReprogExportDate}
            handlePmExportReprogExcel={handlePmExportReprogExcel}
            handlePmExportRetiredSitesExcel={handlePmExportRetiredSitesExcel}
            handlePmExportItemsExcel={handlePmExportItemsExcel}
            exportBusy={exportBusy}
            users={users}
            pmSendTechUserId={pmSendTechUserId}
            setPmSendTechUserId={setPmSendTechUserId}
            pmSendBusy={pmSendBusy}
            handleSendPmMonthPlanning={handleSendPmMonthPlanning}
            pmResetBusy={pmResetBusy}
            handlePmReset={handlePmReset}
            handlePmNocImport={handlePmNocImport}
            handlePmClientImport={handlePmClientImport}
            handlePmGlobalImport={handlePmGlobalImport}
            pmError={pmError}
            pmNotice={pmNotice}
            pmNocProgress={pmNocProgress}
            pmNocStep={pmNocStep}
            pmClientProgress={pmClientProgress}
            pmClientStep={pmClientStep}
            pmClientCompare={pmClientCompare}
            pmGlobalProgress={pmGlobalProgress}
            pmGlobalStep={pmGlobalStep}
            pmGlobalCompare={pmGlobalCompare}
            pmRetiredSites={pmRetiredSites}
            pmItems={pmItems}
            pmImports={pmImports}
            pmSearch={pmSearch}
            setPmSearch={setPmSearch}
            pmFilterFrom={pmFilterFrom}
            setPmFilterFrom={setPmFilterFrom}
            pmFilterTo={pmFilterTo}
            setPmFilterTo={setPmFilterTo}
            pmFilterState={pmFilterState}
            setPmFilterState={setPmFilterState}
            pmFilterType={pmFilterType}
            setPmFilterType={setPmFilterType}
            pmFilterZone={pmFilterZone}
            setPmFilterZone={setPmFilterZone}
            pmFilterReprog={pmFilterReprog}
            setPmFilterReprog={setPmFilterReprog}
            pmDetails={pmDetails}
            setPmDetails={setPmDetails}
            pmReprogOpen={pmReprogOpen}
            setPmReprogOpen={setPmReprogOpen}
            pmReprogItem={pmReprogItem}
            setPmReprogItem={setPmReprogItem}
            pmReprogForm={pmReprogForm}
            setPmReprogForm={setPmReprogForm}
            pmReprogError={pmReprogError}
            setPmReprogError={setPmReprogError}
            pmReprogSaving={pmReprogSaving}
            handlePmOpenReprog={handlePmOpenReprog}
            handlePmSaveReprog={handlePmSaveReprog}
            ficheHistory={ficheHistory}
            sites={sites}
            loadFicheHistory={loadFicheHistory}
            formatDate={formatDate}
            apiFetchJson={apiFetchJson}
            isSuperAdmin={Boolean(authUser?.role === 'admin' && authUser?.zone === 'BZV/POOL')}
            authZone={String(authUser?.zone || '')}
          />

          <InterventionsModal
            open={showInterventions}
            isTechnician={isTechnician}
            isAdmin={isAdmin}
            isViewer={Boolean(isViewer || isWarehouse)}
            authUser={authUser}
            interventionsUiRev={interventionsUiRev}
            bumpInterventionsUiRev={bumpInterventionsUiRev}
            technicianPendingTasksCount={technicianPendingTasksCount}
            technicianUnseenSentCount={technicianUnseenSentCount}
            technicianSeenSentAt={technicianSeenSentAt}
            setTechnicianSeenSentAt={setTechnicianSeenSentAt}
            interventions={interventions}
            setShowInterventions={setShowInterventions}
            interventionsBusy={interventionsBusy}
            interventionsError={interventionsError}
            setInterventionsError={setInterventionsError}
            users={users}
            sites={sites}
            filteredSites={filteredSites}
            doneEpvBySiteId={doneEpvBySiteId}
            currentCampaignMonth={currentCampaignMonth}
            interventionsMonth={interventionsMonth}
            setInterventionsMonth={setInterventionsMonth}
            interventionsStatus={interventionsStatus}
            setInterventionsStatus={setInterventionsStatus}
            interventionsTechnicianUserId={interventionsTechnicianUserId}
            setInterventionsTechnicianUserId={setInterventionsTechnicianUserId}
            loadInterventions={loadInterventions}
            canExportExcel={canExportExcel}
            handleExportInterventionsExcel={handleExportInterventionsExcel}
            exportBusy={exportBusy}
            planningAssignments={planningAssignments}
            setPlanningAssignments={setPlanningAssignments}
            getInterventionKey={getInterventionKey}
            ymdShiftForWorkdays={ymdShiftForWorkdays}
            interventionsPrevMonthRetiredSiteIds={interventionsPrevMonthRetiredSiteIds}
            interventionsPrevMonthKey={interventionsPrevMonthKey}
            technicianInterventionsTab={technicianInterventionsTab}
            setTechnicianInterventionsTab={setTechnicianInterventionsTab}
            showTechnicianInterventionsFilters={showTechnicianInterventionsFilters}
            setShowTechnicianInterventionsFilters={setShowTechnicianInterventionsFilters}
            handleCompleteIntervention={handleCompleteIntervention}
            formatDate={formatDate}
            completeModalOpen={completeModalOpen}
            setCompleteModalOpen={setCompleteModalOpen}
            completeModalSite={completeModalSite}
            setCompleteModalSite={setCompleteModalSite}
            completeModalIntervention={completeModalIntervention}
            setCompleteModalIntervention={setCompleteModalIntervention}
            completeForm={completeForm}
            setCompleteForm={setCompleteForm}
            completeFormError={completeFormError}
            setCompleteFormError={setCompleteFormError}
            nhModalOpen={nhModalOpen}
            setNhModalOpen={setNhModalOpen}
            nhModalSite={nhModalSite}
            setNhModalSite={setNhModalSite}
            nhModalIntervention={nhModalIntervention}
            setNhModalIntervention={setNhModalIntervention}
            nhForm={nhForm}
            setNhForm={setNhForm}
            nhFormError={nhFormError}
            setNhFormError={setNhFormError}
            apiFetchJson={apiFetchJson}
            interventionsZone={interventionsZone}
            setInterventionsZone={setInterventionsZone}
            showZoneFilter={showZoneFilter}
            loadData={loadData}
            onOpenQuarantine={() => setQuarantineOpen(true)}
          />

          <TechnicianNhSiteUpdateModal
            open={technicianNhSiteUpdateOpen}
            sites={filteredSites}
            today={ymdInTimeZone(new Date(), 'Africa/Brazzaville')}
            onClose={() => setTechnicianNhSiteUpdateOpen(false)}
            apiFetchJson={apiFetchJson}
            loadData={loadData}
            loadInterventions={loadInterventions}
            bumpInterventionsUiRev={bumpInterventionsUiRev}
            onOpenQuarantine={() => setQuarantineOpen(true)}
          />

        {(
          <div className="mt-4 mb-6 max-w-7xl mx-auto px-2 sm:px-4 md:px-6 w-full">
            {(!filterUrgency || filterUrgency.length === 0) && !filterPmDate && !(isWarehouse && warehouseSection === 'htc') && urgentSites.length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 sm:p-4 mb-4">
                <div className="flex items-center gap-2 font-bold text-red-900 mb-3 text-sm sm:text-base">
                  <AlertCircle size={18} className="flex-shrink-0" />
                  <span className="break-words">ALERTES URGENTES - Vidanges à effectuer ({urgentSites.length})</span>
                </div>

                <div className="space-y-2">
                  {urgentSites.map((site) => {
                    const days = site?.daysUntilNextPendingEpv ?? getDaysUntil(site?.nextPendingEpvDate);
                    const label = days === null ? '' : days < 0 ? 'RETARD' : days === 0 ? "AUJOURD'HUI" : `${days}j`;
                    return (
                      <div
                        key={site.id}
                        className="bg-white rounded-lg border border-red-100 px-3 py-3 sm:px-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4"
                        style={{ borderLeftWidth: '4px' }}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <div className="font-bold text-gray-900 break-words">{site.nameSite}</div>
                            <span className="text-xs bg-gray-100 px-2 py-0.5 rounded font-mono border border-gray-200">{site.idSite}</span>
                          </div>
                          <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-gray-600 mt-1.5">
                            <span>Technicien: {site.technician}</span>
                            <span className="text-gray-300 hidden sm:inline">|</span>
                            <span>Régime: {Number(site.regime || 0)}H/J</span>
                            <span className="text-gray-300 hidden sm:inline">|</span>
                            <span>NH Estimé: {Number.isFinite(Number(site.nhEstimated)) ? `${site.nhEstimated}H` : '-'}</span>
                            <span className="text-gray-300 hidden sm:inline">|</span>
                            <span>Diff: {Number.isFinite(Number(site.diffEstimated)) ? `${site.diffEstimated}H` : '-'}</span>
                          </div>
                          {isVidangeOver3Months(site?.dateDV) && (
                            <button
                              onClick={() => setVidangeInfoSite(site)}
                              className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 border border-purple-300 hover:bg-purple-200 transition-colors cursor-pointer"
                              title="Cliquez pour voir les détails de la dernière vidange"
                            >
                              <AlertTriangle size={10} />
                              Vidange il y'a +3 mois
                            </button>
                          )}
                        </div>

                        <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start flex-shrink-0 gap-2 sm:gap-0 pt-1 sm:pt-0 border-t sm:border-t-0 border-red-50">
                          <div className="flex items-center gap-2 sm:flex-col sm:items-end sm:gap-0">
                            <div className={`text-sm sm:text-base ${days !== null && days < 0 ? 'text-red-700 font-bold' : 'text-gray-700 font-bold'}`}>{label}</div>
                            <div className="text-xs text-gray-500 sm:mt-1">
                              {site?.nextPendingEpvType ? `${String(site.nextPendingEpvType).trim()} • ` : ''}
                              {formatDate(site?.nextPendingEpvDate || '')}
                            </div>
                          </div>

                          {(() => {
                            const z = String(site?.zone || '')
                              .trim()
                              .toUpperCase()
                              .replace(/\s*\/\s*/g, '/')
                              .replace(/\s+/g, ' ');
                            const c = String(site?.idSite || '')
                              .replace(/[\u200B-\u200D\uFEFF]/g, '')
                              .replace(/\u00A0/g, ' ')
                              .trim()
                              .toUpperCase()
                              .replace(/\s+/g, '');
                            const key = `${z}|${c}`;
                            const months = Array.isArray(urgentRetiredMonthsMap?.[key]) ? urgentRetiredMonthsMap[key] : [];
                            if (months.length === 0) return null;

                            return (
                              <div className="flex flex-wrap gap-1 justify-end sm:pt-1 max-w-[55%] sm:max-w-none">
                                <span className="text-[10px] font-semibold text-slate-600 mr-1">Retiré:</span>
                                {months.slice(0, 6).map((m) => (
                                  <span
                                    key={m}
                                    className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200"
                                  >
                                    {m}
                                  </span>
                                ))}
                              </div>
                            );
                          })()}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            {isWarehouse && warehouseSection !== 'htc' && (
              <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 mb-4 border border-gray-200">
                <div className="font-bold text-gray-900">Référentiel sites</div>
                <div className="text-sm text-gray-600 mt-1">
                  Consultation en lecture seule des sites de votre zone pour contextualiser le traitement des fiches magasin.
                </div>
              </div>
            )}
            {(isWarehouse && warehouseSection === 'htc') ? null : filteredSites.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-6 text-center text-gray-500">
                {isWarehouse ? 'Aucun site disponible pour votre zone.' : 'Aucun site trouvé. Ajoutez un site ou importez votre Excel.'}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
                {sortedSites.map(site => {
                  const next = getNextPendingEpvForSiteRecalculated(site);
                  const daysUntil = getDaysUntil(next?.plannedDate);
                  const urgencyClass = getUrgencyClass(daysUntil, site.retired);

                  const isAuthorizedForSite = isSuperAdmin || isManagerBzvPool || (
                    isManager &&
                    authZone &&
                    String(site?.zone || '').trim().toUpperCase() === String(authZone).trim().toUpperCase()
                  );
                  const canActOnSite = Boolean(isAuthorizedForSite || canWriteSites || canGenerateFiche);

                  const badgeColor = site.retired
                    ? 'bg-gray-500'
                    : daysUntil !== null && daysUntil <= 3
                      ? 'bg-red-600'
                      : daysUntil !== null && daysUntil <= 7
                        ? 'bg-orange-600'
                        : 'bg-green-600';

                  const siteCode = String(site?.idSite || '').trim().toUpperCase().replace(/\s+/g, '');
                  const pmInfo = siteCode ? pmInfoBySiteCode.get(siteCode) : null;
                  const pmDate = pmInfo?.scheduled ? String(pmInfo.scheduled).slice(0, 10) : '';
                  const pmState = pmInfo?.state ? String(pmInfo.state).trim() : '';

                  return (
                    <div key={site.id} className={`bg-white rounded-xl shadow-md border-l-4 ${urgencyClass} overflow-hidden`}>
                      <div className="p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-bold text-base text-gray-800 truncate">{site.nameSite}</h3>
                              <span className="text-xs bg-gray-100 px-2 py-1 rounded font-mono border border-gray-200">{site.idSite}</span>
                            </div>
                            <div className="text-[10px] text-gray-500 mt-1">
                              {site.technician} | {site.generateur} | {site.capacite}
                            </div>
                            {isVidangeOver3Months(site?.dateDV) && (
                              <button
                                onClick={() => setVidangeInfoSite(site)}
                                className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 border border-purple-300 hover:bg-purple-200 transition-colors cursor-pointer"
                                title="Cliquez pour voir les détails de la dernière vidange"
                              >
                                <AlertTriangle size={10} />
                                Vidange il y'a +3 mois
                              </button>
                            )}
                          </div>

                        <div className="flex flex-col items-start sm:items-end gap-2 w-full sm:w-auto">
                          <div className="flex items-center gap-2 w-full sm:w-auto justify-start sm:justify-end">
                            <span className={`${badgeColor} text-white text-xs px-2 py-1 rounded-lg font-semibold`}>
                              {site.retired ? 'RETIRÉ' : 'ACTIF'}
                            </span>
                          </div>

                          <div className="w-full sm:w-auto flex flex-wrap items-start sm:items-end justify-start sm:justify-end gap-1">
                            <div className="text-xs sm:text-[11px] text-gray-700 font-semibold bg-slate-50 border border-slate-200 px-2 py-1 rounded-lg leading-tight">
                              PM: {pmDate ? formatDate(pmDate) : '-'}
                            </div>
                            {(() => {
                              const st = String(pmState || '').trim().toLowerCase();
                              const isClosed = st === 'closed complete' || st === 'closed' || st.includes('closed');
                              const isAwaiting = st === 'awaiting closure' || st === 'awaiting' || st.includes('awaiting');
                              const isWip = st.includes('wip') || st.includes('work in progress') || st.includes('in progress');
                              const dotClass = isClosed ? 'bg-emerald-500' : isAwaiting ? 'bg-amber-500' : isWip ? 'bg-blue-500' : 'bg-gray-400';
                              const labelClass = isClosed ? 'text-emerald-700' : isAwaiting ? 'text-amber-700' : isWip ? 'text-blue-700' : 'text-gray-600';
                              return (
                                <div className={`text-xs sm:text-[10px] ${labelClass} bg-slate-50 border border-slate-200 px-2 py-1 rounded-lg leading-tight flex items-center gap-1`}>
                                  <span className={`inline-block w-2 h-2 rounded-full ${dotClass}`} />
                                  {pmState || '-'}
                                </div>
                              );
                            })()}
                          </div>

                          {!site.retired && daysUntil !== null && (
                            <div className="text-sm font-bold text-gray-900">
                              {daysUntil < 0 ? `Retard ${Math.abs(daysUntil)}j` : daysUntil === 0 ? "AUJOURD'HUI" : `${daysUntil}j`}
                            </div>
                          )}
                        </div>                                                                      
                      </div>

                        <div className="grid grid-cols-3 gap-3 mt-4">
                          <div className="bg-white rounded-lg border border-gray-200 p-2 text-center min-w-0">
                            <div className="text-[10px] text-gray-500">NH updaté</div>
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="text-xs font-semibold text-gray-800 break-words leading-tight">{Number.isFinite(Number(site.nhEstimated)) ? `${site.nhEstimated}H` : '-'}</span>
                              {daysUntil < 0 && !site.retired && (
                                <span className="ml-2 px-2 py-0.5 bg-red-100 text-red-800 text-xs font-medium rounded-full">
                                  En retard
                                </span>
                              )}
                              {site.status === 'done' && <CheckCircle className="text-green-500" size={16} />}
                            </div>
                          </div>
                          <div className="bg-white rounded-lg border border-gray-200 p-2 text-center min-w-0">
                            <div className="text-[10px] text-gray-500">Diff updatée</div>
                            <div className="text-xs font-semibold text-gray-800 break-words leading-tight">{site.diffEstimated}H</div>
                          </div>
                          <div className="bg-white rounded-lg border border-gray-200 p-2 text-center min-w-0">
                            <div className="text-[10px] text-gray-500">Dernier relevé</div>
                            <div className="text-xs font-semibold text-gray-800 break-words leading-tight" title={`Synchro (recalcul auto): ${formatDateTime(site.updatedAt)}`}>{formatDate(site.dateA) || '-'}</div>
                          </div>
                        </div>

                        <div className="mt-4">
                          <div className="text-[10px] font-semibold text-gray-600 mb-2">Échéances du mois en cours</div>
                          <div className="grid grid-cols-3 gap-2">
                            {(() => {
                              const epvDates = calculateEPVDates(site.regime, site.dateA, site.nh1DV, site.nhEstimated, site?.seuil);
                              const allPassages = getSitePassages(site, epvDates);
                              
                              // Current month: completed passages + pending passages in current month
                              const currentMonthPassages = allPassages.filter(p =>
                                p.done || isInCurrentMonth(p.date)
                              );
                              
                              // Sort chronologically
                              currentMonthPassages.sort((a, b) => new Date(a.date) - new Date(b.date));
                              
                              return currentMonthPassages.map((passage, idx) => {
                                const daysUntil = getDaysUntil(passage.date);
                                
                                return (
                                  <div key={`passage-current-${idx}`} className="bg-white rounded-lg border border-gray-200 p-2 text-center">
                                    <div className="text-[10px] text-gray-500">{idx + 1}{idx === 0 ? 'er' : 'e'} passage</div>
                                    <div className="text-xs font-semibold text-gray-800">{formatDate(passage.doneDate || passage.date)}</div>
                                    {passage.done ? (
                                      <div className="text-[10px] text-emerald-700 font-bold">Effectuée le {formatDate(passage.doneDate)}</div>
                                    ) : (
                                      !site.retired && daysUntil !== null && (
                                        <div className="text-[10px] text-gray-500">{daysUntil}j</div>
                                      )
                                    )}
                                  </div>
                                );
                              });
                            })()}
                          </div>
                        </div>

                        <div className="mt-4">
                          <div className="text-[10px] font-semibold text-gray-600 mb-2">Prochaines échéances</div>
                          <div className="grid grid-cols-3 gap-2">
                            {(() => {
                              const epvDates = calculateEPVDates(site.regime, site.dateA, site.nh1DV, site.nhEstimated, site?.seuil);
                              const allPassages = getSitePassages(site, epvDates);
                              
                              // Next month: only pending passages whose dates fall in the next month
                              const nextMonthPassages = allPassages.filter(p =>
                                !p.done && isInNextMonth(p.date)
                              );
                              
                              // Sort chronologically
                              nextMonthPassages.sort((a, b) => new Date(a.date) - new Date(b.date));
                              
                              return nextMonthPassages.map((passage, idx) => {
                                const daysUntil = getDaysUntil(passage.date);
                                
                                return (
                                  <div key={`passage-next-${idx}`} className="bg-white rounded-lg border border-gray-200 p-2 text-center">
                                    <div className="text-[10px] text-gray-500">{idx + 1}{idx === 0 ? 'er' : 'e'} passage</div>
                                    <div className="text-xs font-semibold text-gray-800">{formatDate(passage.date)}</div>
                                    {!site.retired && daysUntil !== null && (
                                      <div className="text-[10px] text-gray-500">{daysUntil}j</div>
                                    )}
                                  </div>
                                );
                              });
                            })()}
                          </div>
                        </div>

                        {canActOnSite && (
                        <div className="grid grid-cols-3 gap-2 mt-4">
                          {isAuthorizedForSite && (
                            <button
                              onClick={() => {
                                setSiteEditChoiceSite(site);
                                setSiteEditChoiceOpen(true);
                              }}
                              className="bg-sky-100 text-sky-700 px-3 py-2 rounded-lg hover:bg-sky-200 font-semibold text-sm flex items-center justify-center gap-2"
                            >
                              <Edit size={16} />
                              Modifier
                            </button>
                          )}
                          {canWriteSites && (
                            <button
                              onClick={() => {
                                setSiteToDelete(site);
                                setShowDeleteConfirm(true);
                              }}
                              className="bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 text-sm font-semibold"
                            >
                              Suppr.
                            </button>
                          )}
                          {canGenerateFiche && (
                            <button
                              onClick={() => {
                                if (!checkFicheAccess(site)) return;
                                if (isSuperAdmin) {
                                  handleOpenSuperAdminFicheChoice(site);
                                  return;
                                }
                                handleGenerateFiche(site);
                              }}
                              className="bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-700 text-sm font-semibold"
                            >
                              Fiches
                            </button>
                          )}
                        </div>
                        )}

                        <button
                          onClick={() => setGeHistorySite(site)}
                          className="mt-2 w-full bg-indigo-50 text-indigo-700 px-3 py-2 rounded-lg hover:bg-indigo-100 font-semibold text-sm flex items-center justify-center gap-2 border border-indigo-200 transition-colors"
                          title="Fiche suivie maintenance G.E. — journal des travaux du générateur"
                        >
                          <History size={16} />
                          Historique GE
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Statistiques */}
        {!isWarehouse && (!filterUrgency || filterUrgency.length === 0) && (
            <SitesStats
              canSetNextTicket={isAdmin || isManager}
              onSetNextTicket={handleSetNextTicketNumber}
              sitesCount={totalSitesFooterCount}
              urgentSitesCount={urgentSites.length}
              retiredSitesCount={retiredSitesCountFooter}
              ticketNumber={ticketNumber}
              ticketZone={String(authUser?.zone || '').trim()}
            />
          )}

      </div>
    </div>
      </div>

      <ToastStack toasts={toasts} onDismiss={(id) => toast.dismiss(id)} />
    </div>

  );
};

export default GeneratorMaintenanceApp;
