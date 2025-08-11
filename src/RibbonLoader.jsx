import { lazy, Suspense } from 'react';

const ribbonComponents = {
  // Home and basic views
  HOME: lazy(() => import('./components/Home')),
  HOME_BLANK: lazy(() => import('./components/HomeBlank')),
  PRODUCTS: lazy(() => import('./components/Products')),
  MEMBER_GRID: lazy(() => import('./components/MemberGrid')),
  ASSETS_GRID: lazy(() => import('./components/AssetsGrid')),
  // Main ribbon views
  // IXONE_VIEW: lazy(() => import('pages/home/ribbon/IxoneRibbon')),
  // WORKFLOW_GRID_VIEW: lazy(() => import('pages/home/ribbon/WorkflowGrid')),
  // WORKFLOW_ADMINISTRATION_GRID_VIEW: lazy(
  //   () => import('pages/home/ribbon/WorkflowAdministrationGridView'),
  // ),
  // WORKFLOW_DETAIL_VIEW: lazy(
  //   () => import('pages/home/ribbon/WorkflowDetailRibbon'),
  // ),
  // WORKFLOW_MAINTAIN: lazy(() => import('pages/home/ribbon/WorkflowMaintain')),
  // WF_TEMPLATE_FULL: lazy(() => import('pages/home/ribbon/WfTemplateFullView')),
  // // Asset views
  // ASSET_FULL_VIEW: lazy(() => import('pages/home/ribbon/AssetFull')),
  // ASSET_FOR_MEMBER: lazy(() => import('pages/home/ribbon/AssetForMember')),
  // // Folder views
  // FOLDER_VIEW: lazy(() => import('pages/home/ribbon/FoldersGridRibbon')),
  // FOLDER_DETAIL: lazy(() => import('pages/home/ribbon/FolderDetailRibbon')),
  // // Product views
  // PRODUCT_FOR_MEMBER: lazy(
  //   () => import('pages/home/ribbon/ProductForMemberRibbon'),
  // ),
  // PRODUCT_FULL_VIEW: lazy(
  //   () => import('pages/home/ribbon/ProductFullViewRibbon'),
  // ),
  // PRODUCT_SUBSCRIPTION: lazy(
  //   () => import('pages/home/ribbon/ProductSubScription'),
  // ),
  // PRODUCT_HISTORY: lazy(() => import('pages/home/ribbon/OnlyCloseRibbon')),
  // PRODUCT_SHEETS: lazy(() => import('pages/home/ribbon/ProductFullViewSheets')),
  // PRODUCT_APL: lazy(() => import('pages/home/ribbon/ProductAPLGrid')),
  // PRODUCT_APL_DETAIL: lazy(() => import('pages/home/ribbon/ProductAPLDetail')),
  // PRODUCT_MAPPING: lazy(() => import('pages/home/ribbon/ProductMapping')),
  // PRODUCT_MAPPING_CONFIG: lazy(
  //   () => import('pages/home/ribbon/ProductMappingConfig'),
  // ),
  // PRODUCT_SYNDICATION_HISTORY: lazy(
  //   () => import('pages/home/ribbon/ProductSyndicationHistory'),
  // ),
  // // Help & Documentation
  // HELP_MAINTENANCE_CATEGORY_VIEW: lazy(
  //   () => import('pages/home/ribbon/HelpMaintenanceCategory'),
  // ),
  // HELP_POST_FULL_VIEW: lazy(() => import('pages/home/ribbon/HelpPostFullView')),
  // HELP_POST_GRID_VIEW: lazy(() => import('pages/home/ribbon/HelpPostGridView')),
  // HELP_ARTICLES_GRID_VIEW: lazy(
  //   () => import('pages/home/ribbon/HelpArticlesGridView'),
  // ),
  // HELP_ARTICLES_FULL_VIEW: lazy(
  //   () => import('pages/home/ribbon/HelpArticleFullView'),
  // ),
  // // Maintenance views
  // MAINTENANCE_EULA_GRID_VIEW: lazy(
  //   () => import('pages/home/ribbon/MaintenanceEulaGridView'),
  // ),
  // MAINTENANCE_EULA_FULL_VIEW: lazy(
  //   () => import('pages/eula-maintenance/components/form/EulaRibbon'),
  // ),
  // MAINTENANCE_MARKUP_GRID_VIEW: lazy(
  //   () => import('pages/home/ribbon/MaintenanceMarkupGridView'),
  // ),
  // MAINTENANCE_MARKUP_FULL_VIEW: lazy(
  //   () => import('pages/home/ribbon/MaintenanceMarkupFullView'),
  // ),
  // MEMBER_MAINTENANCE_VIEW: lazy(
  //   () => import('pages/home/ribbon/MemberMaintenanceGridView'),
  // ),
  // USERS_MAINTENANCE_VIEW: lazy(
  //   () => import('pages/home/ribbon/UsersMaintenanceGridView'),
  // ),
  // // Reporting & Query
  // REPORTING_VIEW: lazy(() => import('pages/home/ribbon/Reportings')),
  // ADVANCED_SEARCH_VIEW: lazy(
  //   () => import('pages/home/ribbon/ReportingFullViewRibbon'),
  // ),
  // QUERY_VIEW: lazy(() => import('pages/home/ribbon/Queries')),
  // CURATED_QUERY_GRID_VIEW: lazy(
  //   () => import('pages/home/ribbon/CuratedQueryGridView'),
  // ),
  // // Communication
  // COMMUNICATION_VIEW: lazy(
  //   () => import('pages/home/ribbon/CommunicationTemplateGridView'),
  // ),
  // COMMUNICATION_FULLVIEW: lazy(
  //   () => import('pages/home/ribbon/CommunicationTemplateFullView'),
  // ),
  // // Subscription
  // MY_SUBSCRIPTION_GRID_VIEW: lazy(
  //   () => import('pages/home/ribbon/MySubscriptionGridView'),
  // ),
  // SUBSCRIPTION_TO_GRID_VIEW: lazy(
  //   () => import('pages/home/ribbon/SubscriptionToGridView'),
  // ),
  // PUBLICATION_GRID_VIEW: lazy(
  //   () => import('pages/home/ribbon/PublicationGridView'),
  // ),
  // // Dashboard & Security
  // DASHBOARD: lazy(() => import('pages/home/ribbon/Dashboard')),
  // ROLE_SECURITY_MANAGE_VIEW: lazy(
  //   () => import('pages/home/ribbon/RibbonRoleSecurityManage'),
  // ),
  // RECIPIENTS_FIELDS_GRID_VIEW: lazy(
  //   () => import('pages/home/ribbon/RecipientsFieldsGridView'),
  // ),
  // REQUEST_GRID: lazy(
  //   () => import('pages/home/ribbon/security-request/RequestGrid'),
  // ),
  // // SSO & Approval
  // SSO_APPROVAL_MEMBER: lazy(
  //   () => import('pages/home/ribbon/sso-approval/SsoApprovalMemberRibbon'),
  // ),
  // SSO_APPROVAL_USER: lazy(
  //   () => import('pages/home/ribbon/sso-approval/SsoApprovalUserRibbon'),
  // ),
  // // Forms
  // FORM_MANAGE: lazy(() => import('pages/home/ribbon/form-manange/FornManage')),
  // FORM_UPLOAD: lazy(() => import('pages/home/ribbon/form-manange/FormUpload')),
  // FORM_EXCEL: lazy(() => import('pages/home/ribbon/form-manange/FormExcel')),
  // FORM_MANAGE_DETAIL: lazy(
  //   () => import('pages/home/ribbon/form-manange/FormManangeDetail'),
  // ),
  // FORM_HISTORY_ENTITY: lazy(
  //   () => import('pages/home/ribbon/form-manange/FormHistoryEntity'),
  // ),
  // // Transition & Ticketing
  // TRANSITION_PAGE: lazy(
  //   () => import('pages/home/ribbon/transition-page/TransitionPage'),
  // ),
  // TRANSITION_PAGE_DETAIL: lazy(
  //   () => import('pages/home/ribbon/transition-page/TransitionPageDetail'),
  // ),
  // TICKETING_SYSTEM: lazy(
  //   () => import('pages/home/ribbon/ticketing-system/TicketingSystemRibbon'),
  // ),
  // TICKETING_GROUP: lazy(
  //   () => import('pages/home/ribbon/ticketing-group/TicketingGroupRibbon'),
  // ),
  // QAS_REQUIRE_FIELD: lazy(
  //   () => import('pages/home/ribbon/qas-require-field/QasRequireFieldRibbon'),
  // ),
};

export const RibbonLoader = ({ componentKey, ...props }) => {
  const Component = ribbonComponents[componentKey];

  if (!Component) {
    return null;
  }

  return (
    <Suspense fallback={null}>
      <Component {...props} />
    </Suspense>
  );
};
