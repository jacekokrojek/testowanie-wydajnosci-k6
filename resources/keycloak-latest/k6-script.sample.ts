
import { KeycloakAdminRESTAPIClient } from './keycloakAdminRESTAPI.ts';


const baseUrl = '<BASE_URL>';
const keycloakAdminRESTAPIClient = new KeycloakAdminRESTAPIClient({ baseUrl });



export default function () {
    let postAdminRealmsBody, realm, realmRepresentation, userId, authenticatorConfigRepresentation, providerId, id, authenticationExecutionRepresentation, executionId, authenticationFlowRepresentation, flowAlias, postAdminRealmsRealmAuthenticationFlowsFlowAliasCopyBody, authenticationExecutionInfoRepresentation, postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsExecutionBody, postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsFlowBody, postAdminRealmsRealmAuthenticationRegisterRequiredActionBody, alias, requiredActionProviderRepresentation, requiredActionConfigRepresentation, postAdminRealmsRealmClientDescriptionConverterBody, clientPoliciesRepresentation, clientProfilesRepresentation, clientScopeRepresentation, clientScopeId, protocolMapperRepresentation, protocol, client, roleRepresentation, clientTypesRepresentation, clientRepresentation, clientInitialAccessCreatePresentation, clientUuid, resourceServerRepresentation, postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionBody, policyEvaluationRequest, postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyBody, resourceRepresentation, resourceId, scopeRepresentation, scopeId, attr, keyStoreConfig, roleContainerId, managementPermissionReference, postAdminRealmsRealmClientsClientUuidNodesBody, node, roleName, targetClientUuid, componentRepresentation, groupId, realmEventsConfigRepresentation, path, groupRepresentation, clientId, postAdminRealmsRealmIdentityProviderImportConfigBody, identityProviderRepresentation, identityProviderMapperRepresentation, locale, postAdminRealmsRealmLocalizationLocaleBody, key, putAdminRealmsRealmLocalizationLocaleKeyBody, organizationRepresentation, memberId, orgId, postAdminRealmsRealmOrganizationsOrgIdIdentityProvidersBody, postAdminRealmsRealmOrganizationsOrgIdMembersBody, postAdminRealmsRealmOrganizationsOrgIdMembersInviteExistingUserBody, postAdminRealmsRealmOrganizationsOrgIdMembersInviteUserBody, postAdminRealmsRealmPartialImportBody, roleId, session, postAdminRealmsRealmTestSMTPConnectionBody, userRepresentation, uPConfig, credentialId, newPreviousCredentialId, putAdminRealmsRealmUsersUserIdCredentialsCredentialIdUserLabelBody, putAdminRealmsRealmUsersUserIdDisableCredentialTypesBody, putAdminRealmsRealmUsersUserIdExecuteActionsEmailBody, provider, federatedIdentityRepresentation, credentialRepresentation, workflowRepresentation, type;

    /**
     * Get accessible realms Returns a list of accessible realms. The list is filtered based on what realms the caller is allowed to view.
     */
    
    const getAdminRealmsResponseData = keycloakAdminRESTAPIClient.getAdminRealms();

    /**
     * Import a realm. Imports a realm from a full representation of that realm.
     */
    postAdminRealmsBody = 'outside';

    const postAdminRealmsResponseData = keycloakAdminRESTAPIClient.postAdminRealms(postAdminRealmsBody,);

    /**
     * Get the top-level representation of the realm It will not include nested information like User and Client representations.
     */
    
    const getAdminRealmsRealmResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealm(realm,);

    /**
     * Update the top-level information of the realm Any user, roles or client information in the representation will be ignored.
     */
    realmRepresentation = {
id: 'ignite',
realm: 'trusty',
displayName: 'cap',
displayNameHtml: 'outlaw',
notBefore: 2602347832571250,
defaultSignatureAlgorithm: 'failing',
revokeRefreshToken: true,
refreshTokenMaxReuse: 2069764295309647,
accessTokenLifespan: 1665066941848981,
accessTokenLifespanForImplicitFlow: 5624641351518603,
ssoSessionIdleTimeout: 4885847351083432,
ssoSessionMaxLifespan: 6002590248830173,
ssoSessionIdleTimeoutRememberMe: 6188656256802322,
ssoSessionMaxLifespanRememberMe: 7287957296641384,
offlineSessionIdleTimeout: 8187120611221972,
offlineSessionMaxLifespanEnabled: false,
offlineSessionMaxLifespan: 6943861650810,
clientSessionIdleTimeout: 5116692082686717,
clientSessionMaxLifespan: 7501007461962193,
clientOfflineSessionIdleTimeout: 8598747709497409,
clientOfflineSessionMaxLifespan: 1303621545435240,
accessCodeLifespan: 2852867550044279,
accessCodeLifespanUserAction: 390136924458348,
accessCodeLifespanLogin: 643411713247915,
actionTokenGeneratedByAdminLifespan: 6279682025274780,
actionTokenGeneratedByUserLifespan: 1996589032968005,
oauth2DeviceCodeLifespan: 765070503171552,
oauth2DevicePollingInterval: 8148492206025997,
enabled: true,
sslRequired: 'bruised',
passwordCredentialGrantAllowed: false,
registrationAllowed: true,
registrationEmailAsUsername: true,
rememberMe: false,
verifyEmail: false,
loginWithEmailAllowed: true,
duplicateEmailsAllowed: false,
resetPasswordAllowed: true,
editUsernameAllowed: false,
userCacheEnabled: true,
realmCacheEnabled: true,
bruteForceProtected: true,
permanentLockout: false,
maxTemporaryLockouts: 2347987434389703,
bruteForceStrategy: 'LINEAR',
maxFailureWaitSeconds: 5418257782835272,
minimumQuickLoginWaitSeconds: 4067631400423767,
waitIncrementSeconds: 7409482909239286,
quickLoginCheckMilliSeconds: 4288375954995545,
maxDeltaTimeSeconds: 5462999992638982,
failureFactor: 5991717455469870,
maxSecondaryAuthFailures: 3251322376696064,
privateKey: 'gosh',
publicKey: 'oh',
certificate: 'although',
codeSecret: 'between',
roles: {
realm: [],
client: {

},
application: {

},

},
groups: [],
defaultRoles: [],
defaultRole: {
id: 'zesty',
name: 'barring',
description: 'molasses',
scopeParamRequired: true,
composite: false,
composites: {
realm: [],
client: {

},
application: {

},

},
clientRole: false,
containerId: 'familiarize',
attributes: {

},

},
adminPermissionsClient: {
id: 'yawn',
clientId: 'whoa',
name: 'idle',
description: 'ouch',
type: 'blah',
rootUrl: 'than',
adminUrl: 'rapid',
baseUrl: 'piglet',
surrogateAuthRequired: false,
enabled: false,
alwaysDisplayInConsole: true,
clientAuthenticatorType: 'stealthily',
secret: 'scary',
registrationAccessToken: 'sprinkles',
defaultRoles: [],
redirectUris: [],
webOrigins: [],
notBefore: 850960616299840,
bearerOnly: true,
consentRequired: false,
standardFlowEnabled: false,
implicitFlowEnabled: false,
directAccessGrantsEnabled: true,
serviceAccountsEnabled: true,
authorizationServicesEnabled: false,
directGrantsOnly: true,
publicClient: true,
frontchannelLogout: false,
protocol: 'ew',
attributes: {

},
authenticationFlowBindingOverrides: {

},
fullScopeAllowed: true,
nodeReRegistrationTimeout: 4573503004901971,
registeredNodes: {

},
protocolMappers: [],
clientTemplate: 'dishonor',
useTemplateConfig: false,
useTemplateScope: false,
useTemplateMappers: true,
defaultClientScopes: [],
optionalClientScopes: [],
authorizationSettings: {
id: 'hmph',
clientId: 'among',
name: 'over',
allowRemoteResourceManagement: false,
policyEnforcementMode: 'ENFORCING',
resources: [],
policies: [],
scopes: [],
decisionStrategy: 'AFFIRMATIVE',
authorizationSchema: {
resourceTypes: {

},

},

},
access: {

},
origin: 'via',

},
defaultGroups: [],
requiredCredentials: [],
passwordPolicy: 'unimpressively',
otpPolicyType: 'grim',
otpPolicyAlgorithm: 'statue',
otpPolicyInitialCounter: 4469112328209756,
otpPolicyDigits: 1949581094012937,
otpPolicyLookAheadWindow: 5452886958938555,
otpPolicyPeriod: 8819815067476617,
otpPolicyCodeReusable: true,
otpSupportedApplications: [],
localizationTexts: {

},
webAuthnPolicyRpEntityName: 'rule',
webAuthnPolicySignatureAlgorithms: [],
webAuthnPolicyRpId: 'um',
webAuthnPolicyAttestationConveyancePreference: 'pfft',
webAuthnPolicyAuthenticatorAttachment: 'among',
webAuthnPolicyRequireResidentKey: 'mmm',
webAuthnPolicyResidentKey: 'messy',
webAuthnPolicyUserVerificationRequirement: 'serene',
webAuthnPolicyCreateTimeout: 7012122191880577,
webAuthnPolicyAvoidSameAuthenticatorRegister: false,
webAuthnPolicyAcceptableAaguids: [],
webAuthnPolicyExtraOrigins: [],
webAuthnPolicyPasswordlessRpEntityName: 'worth',
webAuthnPolicyPasswordlessSignatureAlgorithms: [],
webAuthnPolicyPasswordlessRpId: 'bah',
webAuthnPolicyPasswordlessAttestationConveyancePreference: 'junior',
webAuthnPolicyPasswordlessAuthenticatorAttachment: 'chime',
webAuthnPolicyPasswordlessRequireResidentKey: 'sign',
webAuthnPolicyPasswordlessResidentKey: 'dislocate',
webAuthnPolicyPasswordlessUserVerificationRequirement: 'while',
webAuthnPolicyPasswordlessCreateTimeout: 4402781564824741,
webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister: true,
webAuthnPolicyPasswordlessAcceptableAaguids: [],
webAuthnPolicyPasswordlessExtraOrigins: [],
webAuthnPolicyPasswordlessPasskeysEnabled: false,
webAuthnPolicyPasswordlessMediation: 'unkempt',
clientProfiles: {
profiles: [],
globalProfiles: [],

},
clientPolicies: {
policies: [],
globalPolicies: [],

},
users: [],
federatedUsers: [],
scopeMappings: [],
clientScopeMappings: {

},
clients: [],
clientScopes: [],
defaultDefaultClientScopes: [],
defaultOptionalClientScopes: [],
browserSecurityHeaders: {

},
smtpServer: {

},
userFederationProviders: [],
userFederationMappers: [],
loginTheme: 'whether',
accountTheme: 'times',
adminTheme: 'rosemary',
emailTheme: 'shoulder',
eventsEnabled: false,
eventsExpiration: 6472586539653919,
eventsListeners: [],
enabledEventTypes: [],
adminEventsEnabled: true,
adminEventsDetailsEnabled: false,
identityProviders: [],
identityProviderMappers: [],
protocolMappers: [],
components: {

},
internationalizationEnabled: true,
supportedLocales: [],
defaultLocale: 'ew',
authenticationFlows: [],
authenticatorConfig: [],
requiredActions: [],
browserFlow: 'woot',
registrationFlow: 'complication',
directGrantFlow: 'lovingly',
resetCredentialsFlow: 'politely',
clientAuthenticationFlow: 'while',
dockerAuthenticationFlow: 'circa',
firstBrokerLoginFlow: 'homeschool',
attributes: {

},
keycloakVersion: 'phooey',
userManagedAccessAllowed: true,
organizationsEnabled: false,
organizations: [],
verifiableCredentialsEnabled: true,
adminPermissionsEnabled: false,
social: false,
updateProfileOnInitialSocialLogin: false,
socialProviders: {

},
applicationScopeMappings: {

},
applications: [],
oauthClients: [],
clientTemplates: [],
scimApiEnabled: false,

};

    const putAdminRealmsRealmResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealm(realm,
    realmRepresentation,);

    /**
     * Delete the realm
     */
    
    const deleteAdminRealmsRealmResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealm(realm,);

    /**
     * Get admin events Returns all admin events, or filters events based on URL query parameters listed here
     */
    realm = 'whose';

    const getAdminRealmsRealmAdminEventsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAdminEvents(realm,);

    /**
     * Delete all admin events
     */
    
    const deleteAdminRealmsRealmAdminEventsResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmAdminEvents(realm,);

    /**
     * Clear any user login failures for all users This can release temporary disabled users
     */
    
    const deleteAdminRealmsRealmAttackDetectionBruteForceUsersResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmAttackDetectionBruteForceUsers(realm,);

    /**
     * Get status of a username in brute force detection
     */
    realm = 'geez';
userId = 'remarkable';

    const getAdminRealmsRealmAttackDetectionBruteForceUsersUserIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAttackDetectionBruteForceUsersUserId(realm,
    userId,);

    /**
     * Clear any user login failures for the user This can release temporary disabled user
     */
    realm = 'cod';
userId = 'sticky';

    const deleteAdminRealmsRealmAttackDetectionBruteForceUsersUserIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmAttackDetectionBruteForceUsersUserId(realm,
    userId,);

    /**
     * Get authenticator providers Returns a stream of authenticator providers.
     */
    
    const getAdminRealmsRealmAuthenticationAuthenticatorProvidersResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationAuthenticatorProviders(realm,);

    /**
     * Get client authenticator providers Returns a stream of client authenticator providers.
     */
    
    const getAdminRealmsRealmAuthenticationClientAuthenticatorProvidersResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationClientAuthenticatorProviders(realm,);

    /**
     * Create new authenticator configuration
     */
    authenticatorConfigRepresentation = {
id: 'unless',
alias: 'cosset',
config: {

},

};

    const postAdminRealmsRealmAuthenticationConfigResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmAuthenticationConfig(realm,
    authenticatorConfigRepresentation,);

    /**
     * Get authenticator provider&#x27;s configuration description
     */
    realm = 't-shirt';
providerId = 'fatal';

    const getAdminRealmsRealmAuthenticationConfigDescriptionProviderIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationConfigDescriptionProviderId(realm,
    providerId,);

    /**
     * Get authenticator configuration
     */
    realm = 'receptor';
id = 'madly';

    const getAdminRealmsRealmAuthenticationConfigIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationConfigId(realm,
    id,);

    /**
     * Update authenticator configuration
     */
    realm = 'restfully';
id = 'card';
authenticatorConfigRepresentation = {
id: 'oh',
alias: 'almost',
config: {

},

};

    const putAdminRealmsRealmAuthenticationConfigIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmAuthenticationConfigId(realm,
    id,
    authenticatorConfigRepresentation,);

    /**
     * Delete authenticator configuration
     */
    realm = 'veto';
id = 'westernise';

    const deleteAdminRealmsRealmAuthenticationConfigIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmAuthenticationConfigId(realm,
    id,);

    /**
     * Add new authentication execution
     */
    authenticationExecutionRepresentation = {
authenticatorConfig: 'scamper',
authenticator: 'entrench',
authenticatorFlow: true,
requirement: 'loudly',
priority: 780255624419983,
autheticatorFlow: true,
id: 'unbearably',
flowId: 'portray',
parentFlow: 'delightfully',

};

    const postAdminRealmsRealmAuthenticationExecutionsResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmAuthenticationExecutions(realm,
    authenticationExecutionRepresentation,);

    /**
     * Get Single Execution
     */
    realm = 'an';
executionId = 'scholarship';

    const getAdminRealmsRealmAuthenticationExecutionsExecutionIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationExecutionsExecutionId(realm,
    executionId,);

    /**
     * Delete execution
     */
    realm = 'till';
executionId = 'pick';

    const deleteAdminRealmsRealmAuthenticationExecutionsExecutionIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmAuthenticationExecutionsExecutionId(realm,
    executionId,);

    /**
     * Update execution with new configuration
     */
    realm = 'brightly';
executionId = 'duh';
authenticatorConfigRepresentation = {
id: 'lazily',
alias: 'pretty',
config: {

},

};

    const postAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmAuthenticationExecutionsExecutionIdConfig(realm,
    executionId,
    authenticatorConfigRepresentation,);

    /**
     * Get execution&#x27;s configuration
     */
    realm = 'lest';
executionId = 'offensively';
id = 'elver';

    const getAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigId(realm,
    executionId,
    id,);

    /**
     * Lower execution&#x27;s priority
     */
    realm = 'when';
executionId = 'than';

    const postAdminRealmsRealmAuthenticationExecutionsExecutionIdLowerPriorityResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmAuthenticationExecutionsExecutionIdLowerPriority(realm,
    executionId,);

    /**
     * Raise execution&#x27;s priority
     */
    realm = 'hence';
executionId = 'safeguard';

    const postAdminRealmsRealmAuthenticationExecutionsExecutionIdRaisePriorityResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmAuthenticationExecutionsExecutionIdRaisePriority(realm,
    executionId,);

    /**
     * Get authentication flows Returns a stream of authentication flows.
     */
    
    const getAdminRealmsRealmAuthenticationFlowsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationFlows(realm,);

    /**
     * Create a new authentication flow
     */
    authenticationFlowRepresentation = {
id: 'as',
alias: 'when',
description: 'grade',
providerId: 'excluding',
topLevel: true,
builtIn: false,
authenticationExecutions: [],

};

    const postAdminRealmsRealmAuthenticationFlowsResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmAuthenticationFlows(realm,
    authenticationFlowRepresentation,);

    /**
     * Copy existing authentication flow under a new name The new name is given as &#x27;newName&#x27; attribute of the passed JSON object
     */
    realm = 'gah';
flowAlias = 'decouple';
postAdminRealmsRealmAuthenticationFlowsFlowAliasCopyBody = {

};

    const postAdminRealmsRealmAuthenticationFlowsFlowAliasCopyResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmAuthenticationFlowsFlowAliasCopy(realm,
    flowAlias,
    postAdminRealmsRealmAuthenticationFlowsFlowAliasCopyBody,);

    /**
     * Get authentication executions for a flow
     */
    realm = 'oof';
flowAlias = 'stuff';

    const getAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationFlowsFlowAliasExecutions(realm,
    flowAlias,);

    /**
     * Update authentication executions of a Flow
     */
    realm = 'antique';
flowAlias = 'throughout';
authenticationExecutionInfoRepresentation = {
id: 'since',
requirement: 'negligible',
displayName: 'per',
alias: 'mainstream',
description: 'inside',
requirementChoices: [],
configurable: true,
authenticationFlow: true,
providerId: 'positively',
authenticationConfig: 'impassioned',
flowId: 'roughly',
level: 8168158116270474,
index: 4055353388388536,
priority: 6392714978333434,

};

    const putAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmAuthenticationFlowsFlowAliasExecutions(realm,
    flowAlias,
    authenticationExecutionInfoRepresentation,);

    /**
     * Add new authentication execution to a flow
     */
    realm = 'whether';
flowAlias = 'meanwhile';
postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsExecutionBody = {

};

    const postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsExecutionResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsExecution(realm,
    flowAlias,
    postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsExecutionBody,);

    /**
     * Add new flow with new execution to existing flow
     */
    realm = 'colonialism';
flowAlias = 'um';
postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsFlowBody = {

};

    const postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsFlowResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsFlow(realm,
    flowAlias,
    postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsFlowBody,);

    /**
     * Get authentication flow for id
     */
    realm = 'supposing';
id = 'once';

    const getAdminRealmsRealmAuthenticationFlowsIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationFlowsId(realm,
    id,);

    /**
     * Update an authentication flow
     */
    realm = 'voluntarily';
id = 'in';
authenticationFlowRepresentation = {
id: 'furthermore',
alias: 'er',
description: 'cram',
providerId: 'ha',
topLevel: false,
builtIn: true,
authenticationExecutions: [],

};

    const putAdminRealmsRealmAuthenticationFlowsIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmAuthenticationFlowsId(realm,
    id,
    authenticationFlowRepresentation,);

    /**
     * Delete an authentication flow
     */
    realm = 'willow';
id = 'and';

    const deleteAdminRealmsRealmAuthenticationFlowsIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmAuthenticationFlowsId(realm,
    id,);

    /**
     * Get form action providers Returns a stream of form action providers.
     */
    
    const getAdminRealmsRealmAuthenticationFormActionProvidersResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationFormActionProviders(realm,);

    /**
     * Get form providers Returns a stream of form providers.
     */
    
    const getAdminRealmsRealmAuthenticationFormProvidersResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationFormProviders(realm,);

    /**
     * Get configuration descriptions for all clients
     */
    
    const getAdminRealmsRealmAuthenticationPerClientConfigDescriptionResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationPerClientConfigDescription(realm,);

    /**
     * Register a new required actions
     */
    postAdminRealmsRealmAuthenticationRegisterRequiredActionBody = {

};

    const postAdminRealmsRealmAuthenticationRegisterRequiredActionResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmAuthenticationRegisterRequiredAction(realm,
    postAdminRealmsRealmAuthenticationRegisterRequiredActionBody,);

    /**
     * Get required actions Returns a stream of required actions.
     */
    
    const getAdminRealmsRealmAuthenticationRequiredActionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationRequiredActions(realm,);

    /**
     * Get required action for alias
     */
    realm = 'part';
alias = 'onto';

    const getAdminRealmsRealmAuthenticationRequiredActionsAliasResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationRequiredActionsAlias(realm,
    alias,);

    /**
     * Update required action
     */
    realm = 'woot';
alias = 'sandbar';
requiredActionProviderRepresentation = {
alias: 'thick',
name: 'availability',
providerId: 'lady',
enabled: true,
defaultAction: false,
priority: 8171117062329797,
config: {

},

};

    const putAdminRealmsRealmAuthenticationRequiredActionsAliasResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmAuthenticationRequiredActionsAlias(realm,
    alias,
    requiredActionProviderRepresentation,);

    /**
     * Delete required action
     */
    realm = 'even';
alias = 'provided';

    const deleteAdminRealmsRealmAuthenticationRequiredActionsAliasResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmAuthenticationRequiredActionsAlias(realm,
    alias,);

    /**
     * Get RequiredAction configuration
     */
    realm = 'grouper';
alias = 'er';

    const getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationRequiredActionsAliasConfig(realm,
    alias,);

    /**
     * Update RequiredAction configuration
     */
    realm = 'valiantly';
alias = 'yuck';
requiredActionConfigRepresentation = {
config: {

},

};

    const putAdminRealmsRealmAuthenticationRequiredActionsAliasConfigResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmAuthenticationRequiredActionsAliasConfig(realm,
    alias,
    requiredActionConfigRepresentation,);

    /**
     * Delete RequiredAction configuration
     */
    realm = 'comb';
alias = 'reluctantly';

    const deleteAdminRealmsRealmAuthenticationRequiredActionsAliasConfigResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmAuthenticationRequiredActionsAliasConfig(realm,
    alias,);

    /**
     * Get RequiredAction provider configuration description
     */
    realm = 'surprise';
alias = 'distinction';

    const getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigDescriptionResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigDescription(realm,
    alias,);

    /**
     * Lower required action&#x27;s priority
     */
    realm = 'acidly';
alias = 'but';

    const postAdminRealmsRealmAuthenticationRequiredActionsAliasLowerPriorityResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmAuthenticationRequiredActionsAliasLowerPriority(realm,
    alias,);

    /**
     * Raise required action&#x27;s priority
     */
    realm = 'minus';
alias = 'sentimental';

    const postAdminRealmsRealmAuthenticationRequiredActionsAliasRaisePriorityResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmAuthenticationRequiredActionsAliasRaisePriority(realm,
    alias,);

    /**
     * Get unregistered required actions Returns a stream of unregistered required actions.
     */
    
    const getAdminRealmsRealmAuthenticationUnregisteredRequiredActionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationUnregisteredRequiredActions(realm,);

    /**
     * Base path for importing clients under this realm.
     */
    postAdminRealmsRealmClientDescriptionConverterBody = 'kielbasa';

    const postAdminRealmsRealmClientDescriptionConverterResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientDescriptionConverter(realm,
    postAdminRealmsRealmClientDescriptionConverterBody,);

    /**
     * 
     */
    
    const getAdminRealmsRealmClientPoliciesPoliciesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientPoliciesPolicies(realm,);

    /**
     * 
     */
    clientPoliciesRepresentation = {
policies: [],
globalPolicies: [],

};

    const putAdminRealmsRealmClientPoliciesPoliciesResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmClientPoliciesPolicies(realm,
    clientPoliciesRepresentation,);

    /**
     * 
     */
    realm = true;

    const getAdminRealmsRealmClientPoliciesProfilesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientPoliciesProfiles(realm,);

    /**
     * 
     */
    clientProfilesRepresentation = {
profiles: [],
globalProfiles: [],

};

    const putAdminRealmsRealmClientPoliciesProfilesResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmClientPoliciesProfiles(realm,
    clientProfilesRepresentation,);

    /**
     * Base path for retrieve providers with the configProperties properly filled
     */
    
    const getAdminRealmsRealmClientRegistrationPolicyProvidersResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientRegistrationPolicyProviders(realm,);

    /**
     * Get client scopes belonging to the realm Returns a list of client scopes belonging to the realm
     */
    
    const getAdminRealmsRealmClientScopesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientScopes(realm,);

    /**
     * Create a new client scope Client Scope’s name must be unique!
     */
    clientScopeRepresentation = {
id: 'well-lit',
name: 'searchingly',
description: 'yuck',
protocol: 'vivid',
attributes: {

},
protocolMappers: [],

};

    const postAdminRealmsRealmClientScopesResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientScopes(realm,
    clientScopeRepresentation,);

    /**
     * Get representation of the client scope
     */
    
    const getAdminRealmsRealmClientScopesClientScopeIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientScopesClientScopeId(realm,
    clientScopeId,);

    /**
     * Update the client scope
     */
    clientScopeRepresentation = {
id: 'however',
name: 'or',
description: 'grass',
protocol: 'pish',
attributes: {

},
protocolMappers: [],

};

    const putAdminRealmsRealmClientScopesClientScopeIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmClientScopesClientScopeId(realm,
    clientScopeId,
    clientScopeRepresentation,);

    /**
     * Delete the client scope
     */
    
    const deleteAdminRealmsRealmClientScopesClientScopeIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientScopesClientScopeId(realm,
    clientScopeId,);

    /**
     * Create multiple mappers
     */
    protocolMapperRepresentation = [];

    const postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersAddModelsResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersAddModels(realm,
    clientScopeId,
    protocolMapperRepresentation,);

    /**
     * Get mappers
     */
    
    const getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModels(realm,
    clientScopeId,);

    /**
     * Create a mapper
     */
    protocolMapperRepresentation = {
id: 'entomb',
name: 'sometimes',
protocol: 'lawmaker',
protocolMapper: 'ample',
consentRequired: false,
consentText: 'gosh',
config: {

},

};

    const postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModels(realm,
    clientScopeId,
    protocolMapperRepresentation,);

    /**
     * Get mapper by id
     */
    realm = 'manipulate';
clientScopeId = 'so';
id = 'doubtfully';

    const getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId(realm,
    clientScopeId,
    id,);

    /**
     * Update the mapper
     */
    realm = 'bah';
clientScopeId = 'whereas';
id = 'gullible';
protocolMapperRepresentation = {
id: 'atop',
name: 'woot',
protocol: 'violently',
protocolMapper: 'steeple',
consentRequired: false,
consentText: 'within',
config: {

},

};

    const putAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId(realm,
    clientScopeId,
    id,
    protocolMapperRepresentation,);

    /**
     * Delete the mapper
     */
    realm = 'atop';
clientScopeId = 'during';
id = 'international';

    const deleteAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId(realm,
    clientScopeId,
    id,);

    /**
     * Get mappers by name for a specific protocol
     */
    realm = 'between';
clientScopeId = 'merit';
protocol = 'nor';

    const getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersProtocolProtocolResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersProtocolProtocol(realm,
    clientScopeId,
    protocol,);

    /**
     * Get all scope mappings for the client
     */
    
    const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientScopesClientScopeIdScopeMappings(realm,
    clientScopeId,);

    /**
     * Get the roles associated with a client&#x27;s scope Returns roles for the client.
     */
    
    const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClient(realm,
    clientScopeId,
    client,);

    /**
     * Add client-level roles to the client&#x27;s scope
     */
    roleRepresentation = [];

    const postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClient(realm,
    clientScopeId,
    client,
    roleRepresentation,);

    /**
     * Remove client-level roles from the client&#x27;s scope.
     */
    roleRepresentation = [];

    const deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClient(realm,
    clientScopeId,
    client,
    roleRepresentation,);

    /**
     * The available client-level roles Returns the roles for the client that can be associated with the client&#x27;s scope
     */
    
    const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientAvailableResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientAvailable(realm,
    clientScopeId,
    client,);

    /**
     * Get effective client roles Returns the roles for the client that are associated with the client&#x27;s scope.
     */
    realm = true;
client = true;

    const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientCompositeResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientComposite(realm,
    clientScopeId,
    client,);

    /**
     * Get realm-level roles associated with the client&#x27;s scope
     */
    
    const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealm(realm,
    clientScopeId,);

    /**
     * Add a set of realm-level roles to the client&#x27;s scope
     */
    roleRepresentation = [];

    const postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealm(realm,
    clientScopeId,
    roleRepresentation,);

    /**
     * Remove a set of realm-level roles from the client&#x27;s scope
     */
    roleRepresentation = [];

    const deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealm(realm,
    clientScopeId,
    roleRepresentation,);

    /**
     * Get realm-level roles that are available to attach to this client&#x27;s scope
     */
    
    const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmAvailableResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmAvailable(realm,
    clientScopeId,);

    /**
     * Get effective realm-level roles associated with the client’s scope What this does is recurse any composite roles associated with the client’s scope and adds the roles to this lists.
     */
    realm = true;
clientScopeId = true;

    const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmCompositeResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmComposite(realm,
    clientScopeId,);

    /**
     * Get client session stats Returns a JSON map.
     */
    
    const getAdminRealmsRealmClientSessionStatsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientSessionStats(realm,);

    /**
     * Get client scopes belonging to the realm Returns a list of client scopes belonging to the realm
     */
    
    const getAdminRealmsRealmClientTemplatesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientTemplates(realm,);

    /**
     * Create a new client scope Client Scope’s name must be unique!
     */
    clientScopeRepresentation = {
id: 'requirement',
name: 'forenenst',
description: 'which',
protocol: 'weakly',
attributes: {

},
protocolMappers: [],

};

    const postAdminRealmsRealmClientTemplatesResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientTemplates(realm,
    clientScopeRepresentation,);

    /**
     * Get representation of the client scope
     */
    
    const getAdminRealmsRealmClientTemplatesClientScopeIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientTemplatesClientScopeId(realm,
    clientScopeId,);

    /**
     * Update the client scope
     */
    clientScopeRepresentation = {
id: 'design',
name: 'tame',
description: 'blah',
protocol: 'delectable',
attributes: {

},
protocolMappers: [],

};

    const putAdminRealmsRealmClientTemplatesClientScopeIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmClientTemplatesClientScopeId(realm,
    clientScopeId,
    clientScopeRepresentation,);

    /**
     * Delete the client scope
     */
    
    const deleteAdminRealmsRealmClientTemplatesClientScopeIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientTemplatesClientScopeId(realm,
    clientScopeId,);

    /**
     * Create multiple mappers
     */
    protocolMapperRepresentation = [];

    const postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersAddModelsResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersAddModels(realm,
    clientScopeId,
    protocolMapperRepresentation,);

    /**
     * Get mappers
     */
    
    const getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModels(realm,
    clientScopeId,);

    /**
     * Create a mapper
     */
    protocolMapperRepresentation = {
id: 'notwithstanding',
name: 'off',
protocol: 'suburban',
protocolMapper: 'slink',
consentRequired: true,
consentText: 'book',
config: {

},

};

    const postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModels(realm,
    clientScopeId,
    protocolMapperRepresentation,);

    /**
     * Get mapper by id
     */
    realm = 'er';
clientScopeId = 'old';
id = 'without';

    const getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId(realm,
    clientScopeId,
    id,);

    /**
     * Update the mapper
     */
    realm = 'beside';
clientScopeId = 'card';
id = 'busily';
protocolMapperRepresentation = {
id: 'prioritize',
name: 'slipper',
protocol: 'troubled',
protocolMapper: 'frantically',
consentRequired: false,
consentText: 'circle',
config: {

},

};

    const putAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId(realm,
    clientScopeId,
    id,
    protocolMapperRepresentation,);

    /**
     * Delete the mapper
     */
    realm = 'thigh';
clientScopeId = 'with';
id = 'although';

    const deleteAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId(realm,
    clientScopeId,
    id,);

    /**
     * Get mappers by name for a specific protocol
     */
    realm = 'tectonics';
clientScopeId = 'wherever';
protocol = 'wholly';

    const getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersProtocolProtocolResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersProtocolProtocol(realm,
    clientScopeId,
    protocol,);

    /**
     * Get all scope mappings for the client
     */
    
    const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappings(realm,
    clientScopeId,);

    /**
     * Get the roles associated with a client&#x27;s scope Returns roles for the client.
     */
    
    const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClient(realm,
    clientScopeId,
    client,);

    /**
     * Add client-level roles to the client&#x27;s scope
     */
    roleRepresentation = [];

    const postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClient(realm,
    clientScopeId,
    client,
    roleRepresentation,);

    /**
     * Remove client-level roles from the client&#x27;s scope.
     */
    roleRepresentation = [];

    const deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClient(realm,
    clientScopeId,
    client,
    roleRepresentation,);

    /**
     * The available client-level roles Returns the roles for the client that can be associated with the client&#x27;s scope
     */
    
    const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientAvailableResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientAvailable(realm,
    clientScopeId,
    client,);

    /**
     * Get effective client roles Returns the roles for the client that are associated with the client&#x27;s scope.
     */
    clientScopeId = true;

    const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientCompositeResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientComposite(realm,
    clientScopeId,
    client,);

    /**
     * Get realm-level roles associated with the client&#x27;s scope
     */
    
    const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealm(realm,
    clientScopeId,);

    /**
     * Add a set of realm-level roles to the client&#x27;s scope
     */
    roleRepresentation = [];

    const postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealm(realm,
    clientScopeId,
    roleRepresentation,);

    /**
     * Remove a set of realm-level roles from the client&#x27;s scope
     */
    roleRepresentation = [];

    const deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealm(realm,
    clientScopeId,
    roleRepresentation,);

    /**
     * Get realm-level roles that are available to attach to this client&#x27;s scope
     */
    
    const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmAvailableResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmAvailable(realm,
    clientScopeId,);

    /**
     * Get effective realm-level roles associated with the client’s scope What this does is recurse any composite roles associated with the client’s scope and adds the roles to this lists.
     */
    clientScopeId = true;

    const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmCompositeResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmComposite(realm,
    clientScopeId,);

    /**
     * List all client types available in the current realm
     */
    
    const getAdminRealmsRealmClientTypesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientTypes(realm,);

    /**
     * Update a client type
     */
    clientTypesRepresentation = {
client-types: [],
global-client-types: [],

};

    const putAdminRealmsRealmClientTypesResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmClientTypes(realm,
    clientTypesRepresentation,);

    /**
     * Get clients belonging to the realm.
     */
    realm = 'deceivingly';

    const getAdminRealmsRealmClientsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClients(realm,);

    /**
     * Create a new client Client’s client_id must be unique!
     */
    clientRepresentation = {
id: 'valuable',
clientId: 'amongst',
name: 'flight',
description: 'pfft',
type: 'break',
rootUrl: 'spirited',
adminUrl: 'dead',
baseUrl: 'damp',
surrogateAuthRequired: false,
enabled: true,
alwaysDisplayInConsole: true,
clientAuthenticatorType: 'brr',
secret: 'after',
registrationAccessToken: 'surprisingly',
defaultRoles: [],
redirectUris: [],
webOrigins: [],
notBefore: 2944702336147436,
bearerOnly: true,
consentRequired: false,
standardFlowEnabled: false,
implicitFlowEnabled: true,
directAccessGrantsEnabled: false,
serviceAccountsEnabled: false,
authorizationServicesEnabled: false,
directGrantsOnly: true,
publicClient: false,
frontchannelLogout: false,
protocol: 'before',
attributes: {

},
authenticationFlowBindingOverrides: {

},
fullScopeAllowed: false,
nodeReRegistrationTimeout: 556068387842481,
registeredNodes: {

},
protocolMappers: [],
clientTemplate: 'shrill',
useTemplateConfig: true,
useTemplateScope: false,
useTemplateMappers: false,
defaultClientScopes: [],
optionalClientScopes: [],
authorizationSettings: {
id: 'gah',
clientId: 'gosh',
name: 'energetically',
allowRemoteResourceManagement: true,
policyEnforcementMode: 'ENFORCING',
resources: [],
policies: [],
scopes: [],
decisionStrategy: 'AFFIRMATIVE',
authorizationSchema: {
resourceTypes: {

},

},

},
access: {

},
origin: 'hose',

};

    const postAdminRealmsRealmClientsResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClients(realm,
    clientRepresentation,);

    /**
     * 
     */
    
    const getAdminRealmsRealmClientsInitialAccessResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsInitialAccess(realm,);

    /**
     * Create a new initial access token.
     */
    clientInitialAccessCreatePresentation = {
expiration: 7175543982501871,
count: 291353157526493,
webOrigins: [],

};

    const postAdminRealmsRealmClientsInitialAccessResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsInitialAccess(realm,
    clientInitialAccessCreatePresentation,);

    /**
     * 
     */
    realm = 'moisten';
id = 'haze';

    const deleteAdminRealmsRealmClientsInitialAccessIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientsInitialAccessId(realm,
    id,);

    /**
     * Get representation of the client
     */
    
    const getAdminRealmsRealmClientsClientUuidResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuid(realm,
    clientUuid,);

    /**
     * Update the client
     */
    clientRepresentation = {
id: 'dearest',
clientId: 'funny',
name: 'divert',
description: 'psst',
type: 'youthfully',
rootUrl: 'of',
adminUrl: 'sometimes',
baseUrl: 'failing',
surrogateAuthRequired: false,
enabled: false,
alwaysDisplayInConsole: true,
clientAuthenticatorType: 'beyond',
secret: 'snoopy',
registrationAccessToken: 'consequently',
defaultRoles: [],
redirectUris: [],
webOrigins: [],
notBefore: 8479694271582442,
bearerOnly: true,
consentRequired: false,
standardFlowEnabled: true,
implicitFlowEnabled: false,
directAccessGrantsEnabled: false,
serviceAccountsEnabled: false,
authorizationServicesEnabled: false,
directGrantsOnly: false,
publicClient: true,
frontchannelLogout: true,
protocol: 'how',
attributes: {

},
authenticationFlowBindingOverrides: {

},
fullScopeAllowed: false,
nodeReRegistrationTimeout: 3809704222393459,
registeredNodes: {

},
protocolMappers: [],
clientTemplate: 'into',
useTemplateConfig: false,
useTemplateScope: true,
useTemplateMappers: true,
defaultClientScopes: [],
optionalClientScopes: [],
authorizationSettings: {
id: 'creamy',
clientId: 'scenario',
name: 'hoot',
allowRemoteResourceManagement: true,
policyEnforcementMode: 'ENFORCING',
resources: [],
policies: [],
scopes: [],
decisionStrategy: 'AFFIRMATIVE',
authorizationSchema: {
resourceTypes: {

},

},

},
access: {

},
origin: 'but',

};

    const putAdminRealmsRealmClientsClientUuidResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmClientsClientUuid(realm,
    clientUuid,
    clientRepresentation,);

    /**
     * Delete the client
     */
    
    const deleteAdminRealmsRealmClientsClientUuidResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientsClientUuid(realm,
    clientUuid,);

    /**
     * 
     */
    
    const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServer(realm,
    clientUuid,);

    /**
     * 
     */
    resourceServerRepresentation = {
id: 'pish',
clientId: 'emboss',
name: 'haircut',
allowRemoteResourceManagement: false,
policyEnforcementMode: 'ENFORCING',
resources: [],
policies: [],
scopes: [],
decisionStrategy: 'AFFIRMATIVE',
authorizationSchema: {
resourceTypes: {

},

},

};

    const putAdminRealmsRealmClientsClientUuidAuthzResourceServerResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmClientsClientUuidAuthzResourceServer(realm,
    clientUuid,
    resourceServerRepresentation,);

    /**
     * 
     */
    resourceServerRepresentation = {
id: 'nor',
clientId: 'joyous',
name: 'status',
allowRemoteResourceManagement: true,
policyEnforcementMode: 'ENFORCING',
resources: [],
policies: [],
scopes: [],
decisionStrategy: 'AFFIRMATIVE',
authorizationSchema: {
resourceTypes: {

},

},

};

    const postAdminRealmsRealmClientsClientUuidAuthzResourceServerImportResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidAuthzResourceServerImport(realm,
    clientUuid,
    resourceServerRepresentation,);

    /**
     * 
     */
    realm = 'grandiose';
clientUuid = 'consequently';

    const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermission(realm,
    clientUuid,);

    /**
     * 
     */
    postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionBody = 'hollow';

    const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermission(realm,
    clientUuid,
    postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionBody,);

    /**
     * 
     */
    policyEvaluationRequest = {
context: {

},
resources: [],
resourceType: 'oddly',
clientId: 'advertisement',
userId: 'tiny',
roleIds: [],
entitlements: false,

};

    const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionEvaluateResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionEvaluate(realm,
    clientUuid,
    policyEvaluationRequest,);

    /**
     * 
     */
    
    const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionProvidersResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionProviders(realm,
    clientUuid,);

    /**
     * 
     */
    realm = 'blah';
clientUuid = 'lest';

    const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionSearchResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionSearch(realm,
    clientUuid,);

    /**
     * 
     */
    realm = 'pack';
clientUuid = 'enormously';

    const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicy(realm,
    clientUuid,);

    /**
     * 
     */
    postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyBody = 'negotiation';

    const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicy(realm,
    clientUuid,
    postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyBody,);

    /**
     * 
     */
    policyEvaluationRequest = {
context: {

},
resources: [],
resourceType: 'yearningly',
clientId: 'pish',
userId: 'psst',
roleIds: [],
entitlements: false,

};

    const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyEvaluateResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyEvaluate(realm,
    clientUuid,
    policyEvaluationRequest,);

    /**
     * 
     */
    
    const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyProvidersResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyProviders(realm,
    clientUuid,);

    /**
     * 
     */
    realm = 'yet';
clientUuid = 'breastplate';

    const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicySearchResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicySearch(realm,
    clientUuid,);

    /**
     * 
     */
    realm = 'softly';
clientUuid = 'metallic';

    const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerResource(realm,
    clientUuid,);

    /**
     * 
     */
    resourceRepresentation = {
_id: 'bah',
name: 'triumphantly',
uris: [],
type: 'bossy',
scopes: [],
icon_uri: 'yippee',
owner: {

},
ownerManagedAccess: true,
displayName: 'bah',
attributes: {

},
uri: 'crocodile',
scopesUma: [],

};

    const postAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidAuthzResourceServerResource(realm,
    clientUuid,
    resourceRepresentation,);

    /**
     * 
     */
    realm = 'know';
clientUuid = 'brr';

    const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceSearchResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceSearch(realm,
    clientUuid,);

    /**
     * 
     */
    realm = 'swim';
clientUuid = 'once';
resourceId = 'forswear';

    const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId(realm,
    clientUuid,
    resourceId,);

    /**
     * 
     */
    realm = 'enchanting';
clientUuid = 'even';
resourceId = 'duh';
resourceRepresentation = {
_id: 'uh-huh',
name: 'lest',
uris: [],
type: 'graffiti',
scopes: [],
icon_uri: 'stitcher',
owner: {

},
ownerManagedAccess: true,
displayName: 'spectacles',
attributes: {

},
uri: 'drat',
scopesUma: [],

};

    const putAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId(realm,
    clientUuid,
    resourceId,
    resourceRepresentation,);

    /**
     * 
     */
    realm = 'around';
clientUuid = 'for';
resourceId = 'inveigle';

    const deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId(realm,
    clientUuid,
    resourceId,);

    /**
     * 
     */
    realm = 'across';
clientUuid = 'that';
resourceId = 'times';

    const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdAttributesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdAttributes(realm,
    clientUuid,
    resourceId,);

    /**
     * 
     */
    realm = 'upliftingly';
clientUuid = 'but';
resourceId = 'bleakly';

    const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdPermissionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdPermissions(realm,
    clientUuid,
    resourceId,);

    /**
     * 
     */
    realm = 'bah';
clientUuid = 'disinherit';
resourceId = 'greedily';

    const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdScopesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdScopes(realm,
    clientUuid,
    resourceId,);

    /**
     * 
     */
    realm = 6098622613927580;
clientUuid = 2452477477813066;

    const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerScope(realm,
    clientUuid,);

    /**
     * 
     */
    scopeRepresentation = {
id: 'astride',
name: 'by',
iconUri: 'monstrous',
policies: [],
resources: [],
displayName: 'more',

};

    const postAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidAuthzResourceServerScope(realm,
    clientUuid,
    scopeRepresentation,);

    /**
     * 
     */
    realm = 'yuck';
clientUuid = 'jeopardise';

    const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeSearchResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeSearch(realm,
    clientUuid,);

    /**
     * 
     */
    realm = 'yum';
clientUuid = 'wherever';
scopeId = 'around';

    const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId(realm,
    clientUuid,
    scopeId,);

    /**
     * 
     */
    realm = 'swing';
clientUuid = 'out';
scopeId = 'hmph';
scopeRepresentation = {
id: 'frantically',
name: 'criminal',
iconUri: 'boo',
policies: [],
resources: [],
displayName: 'however',

};

    const putAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId(realm,
    clientUuid,
    scopeId,
    scopeRepresentation,);

    /**
     * 
     */
    realm = 'buzzing';
clientUuid = 'pry';
scopeId = 'pish';

    const deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId(realm,
    clientUuid,
    scopeId,);

    /**
     * 
     */
    realm = 'repeatedly';
clientUuid = 'dreamily';
scopeId = 'blissfully';

    const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdPermissionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdPermissions(realm,
    clientUuid,
    scopeId,);

    /**
     * 
     */
    realm = 'forearm';
clientUuid = 'supposing';
scopeId = 'libel';

    const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdResourcesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdResources(realm,
    clientUuid,
    scopeId,);

    /**
     * 
     */
    
    const getAdminRealmsRealmClientsClientUuidAuthzResourceServerSettingsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerSettings(realm,
    clientUuid,);

    /**
     * Get key info
     */
    
    const getAdminRealmsRealmClientsClientUuidCertificatesAttrResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidCertificatesAttr(realm,
    clientUuid,
    attr,);

    /**
     * Get a keystore file for the client, containing private key and public certificate
     */
    keyStoreConfig = {
realmCertificate: false,
storePassword: 'circle',
keyPassword: 'flimsy',
keyAlias: 'ah',
realmAlias: 'now',
format: 'even',
keySize: 8170551634820748,
validity: 4305212709575488,

};

    const postAdminRealmsRealmClientsClientUuidCertificatesAttrDownloadResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidCertificatesAttrDownload(realm,
    clientUuid,
    attr,
    keyStoreConfig,);

    /**
     * Generate a new certificate with new key pair
     */
    
    const postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerateResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerate(realm,
    clientUuid,
    attr,);

    /**
     * Generate a new keypair and certificate, and get the private key file

Generates a keypair and certificate and serves the private key in a specified keystore format.
Only generated public certificate is saved in Keycloak DB - the private key is not.
     */
    keyStoreConfig = {
realmCertificate: true,
storePassword: 'ecstatic',
keyPassword: 'teriyaki',
keyAlias: 'pulverize',
realmAlias: 'refute',
format: 'leading',
keySize: 8551921056110926,
validity: 7815953208962726,

};

    const postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerateAndDownloadResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerateAndDownload(realm,
    clientUuid,
    attr,
    keyStoreConfig,);

    /**
     * Upload certificate and eventually private key
     */
    
    const postAdminRealmsRealmClientsClientUuidCertificatesAttrUploadResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidCertificatesAttrUpload(realm,
    clientUuid,
    attr,);

    /**
     * Upload only certificate, not private key
     */
    
    const postAdminRealmsRealmClientsClientUuidCertificatesAttrUploadCertificateResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidCertificatesAttrUploadCertificate(realm,
    clientUuid,
    attr,);

    /**
     * Get the client secret
     */
    
    const getAdminRealmsRealmClientsClientUuidClientSecretResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidClientSecret(realm,
    clientUuid,);

    /**
     * Generate a new secret for the client
     */
    
    const postAdminRealmsRealmClientsClientUuidClientSecretResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidClientSecret(realm,
    clientUuid,);

    /**
     * Get the rotated client secret
     */
    
    const getAdminRealmsRealmClientsClientUuidClientSecretRotatedResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidClientSecretRotated(realm,
    clientUuid,);

    /**
     * Invalidate the rotated secret for the client
     */
    
    const deleteAdminRealmsRealmClientsClientUuidClientSecretRotatedResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientsClientUuidClientSecretRotated(realm,
    clientUuid,);

    /**
     * Get default client scopes.  Only name and ids are returned.
     */
    
    const getAdminRealmsRealmClientsClientUuidDefaultClientScopesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidDefaultClientScopes(realm,
    clientUuid,);

    /**
     * 
     */
    realm = 'heavily';
clientUuid = 'repossess';
clientScopeId = 'industrialize';

    const putAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeId(realm,
    clientUuid,
    clientScopeId,);

    /**
     * 
     */
    realm = 'where';
clientUuid = 'decode';
clientScopeId = 'before';

    const deleteAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeId(realm,
    clientUuid,
    clientScopeId,);

    /**
     * Create JSON with payload of example access token
     */
    realm = 'what';
clientUuid = 'with';

    const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleAccessTokenResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleAccessToken(realm,
    clientUuid,);

    /**
     * Create JSON with payload of example id token
     */
    realm = 'how';
clientUuid = 'reorient';

    const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleIdTokenResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleIdToken(realm,
    clientUuid,);

    /**
     * Create JSON with an example SAML response as payload
     */
    realm = 'emphasise';
clientUuid = 'meh';

    const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleSamlResponseResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleSamlResponse(realm,
    clientUuid,);

    /**
     * Create JSON with payload of example user info
     */
    realm = 'ameliorate';
clientUuid = 'till';

    const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleUserinfoResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleUserinfo(realm,
    clientUuid,);

    /**
     * Return list of all protocol mappers, which will be used when generating tokens issued for particular client.
     */
    realm = 'ugh';
clientUuid = 'next';

    const getAdminRealmsRealmClientsClientUuidEvaluateScopesProtocolMappersResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidEvaluateScopesProtocolMappers(realm,
    clientUuid,);

    /**
     * Get effective scope mapping of all roles of particular role container, which this client is defacto allowed to have in the accessToken issued for him.
     */
    
    const getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdGrantedResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdGranted(realm,
    clientUuid,
    roleContainerId,);

    /**
     * Get roles, which this client doesn&#x27;t have scope for and can&#x27;t have them in the accessToken issued for him.
     */
    
    const getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdNotGrantedResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdNotGranted(realm,
    clientUuid,
    roleContainerId,);

    /**
     * 
     */
    realm = 'at';
clientUuid = 'yuck';
providerId = 'uh-huh';

    const getAdminRealmsRealmClientsClientUuidInstallationProvidersProviderIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidInstallationProvidersProviderId(realm,
    clientUuid,
    providerId,);

    /**
     * Return object stating whether client Authorization permissions have been initialized or not and a reference
     */
    
    const getAdminRealmsRealmClientsClientUuidManagementPermissionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidManagementPermissions(realm,
    clientUuid,);

    /**
     * Return object stating whether client Authorization permissions have been initialized or not and a reference
     */
    managementPermissionReference = {
enabled: true,
resource: 'against',
scopePermissions: {

},

};

    const putAdminRealmsRealmClientsClientUuidManagementPermissionsResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmClientsClientUuidManagementPermissions(realm,
    clientUuid,
    managementPermissionReference,);

    /**
     * Register a cluster node with the client Manually register cluster node to this client - usually it’s not needed to call this directly as adapter should handle by sending registration request to Keycloak
     */
    postAdminRealmsRealmClientsClientUuidNodesBody = {

};

    const postAdminRealmsRealmClientsClientUuidNodesResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidNodes(realm,
    clientUuid,
    postAdminRealmsRealmClientsClientUuidNodesBody,);

    /**
     * Unregister a cluster node from the client
     */
    realm = 'aside';
clientUuid = 'upon';
node = 'intrigue';

    const deleteAdminRealmsRealmClientsClientUuidNodesNodeResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientsClientUuidNodesNode(realm,
    clientUuid,
    node,);

    /**
     * Get application offline session count Returns a number of offline user sessions associated with this client { &quot;count&quot;: number }
     */
    
    const getAdminRealmsRealmClientsClientUuidOfflineSessionCountResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidOfflineSessionCount(realm,
    clientUuid,);

    /**
     * Get offline sessions for client. Returns a list of offline user sessions associated with this client
     */
    realm = 2747311529069189;
clientUuid = 4807661675678502;

    const getAdminRealmsRealmClientsClientUuidOfflineSessionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidOfflineSessions(realm,
    clientUuid,);

    /**
     * Get optional client scopes.  Only name and ids are returned.
     */
    
    const getAdminRealmsRealmClientsClientUuidOptionalClientScopesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidOptionalClientScopes(realm,
    clientUuid,);

    /**
     * 
     */
    realm = 'vacantly';
clientUuid = 'within';
clientScopeId = 'awareness';

    const putAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeId(realm,
    clientUuid,
    clientScopeId,);

    /**
     * 
     */
    realm = 'furthermore';
clientUuid = 'although';
clientScopeId = 'gad';

    const deleteAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeId(realm,
    clientUuid,
    clientScopeId,);

    /**
     * Create multiple mappers
     */
    protocolMapperRepresentation = [];

    const postAdminRealmsRealmClientsClientUuidProtocolMappersAddModelsResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidProtocolMappersAddModels(realm,
    clientUuid,
    protocolMapperRepresentation,);

    /**
     * Get mappers
     */
    
    const getAdminRealmsRealmClientsClientUuidProtocolMappersModelsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidProtocolMappersModels(realm,
    clientUuid,);

    /**
     * Create a mapper
     */
    protocolMapperRepresentation = {
id: 'aha',
name: 'reluctantly',
protocol: 'ew',
protocolMapper: 'quicker',
consentRequired: false,
consentText: 'solvency',
config: {

},

};

    const postAdminRealmsRealmClientsClientUuidProtocolMappersModelsResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidProtocolMappersModels(realm,
    clientUuid,
    protocolMapperRepresentation,);

    /**
     * Get mapper by id
     */
    realm = 'possible';
clientUuid = 'wilted';
id = 'adult';

    const getAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidProtocolMappersModelsId(realm,
    clientUuid,
    id,);

    /**
     * Update the mapper
     */
    realm = 'wretched';
clientUuid = 'even';
id = 'lightly';
protocolMapperRepresentation = {
id: 'negotiation',
name: 'cooperative',
protocol: 'pastel',
protocolMapper: 'duh',
consentRequired: true,
consentText: 'develop',
config: {

},

};

    const putAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmClientsClientUuidProtocolMappersModelsId(realm,
    clientUuid,
    id,
    protocolMapperRepresentation,);

    /**
     * Delete the mapper
     */
    realm = 'less';
clientUuid = 'who';
id = 'excess';

    const deleteAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientsClientUuidProtocolMappersModelsId(realm,
    clientUuid,
    id,);

    /**
     * Get mappers by name for a specific protocol
     */
    realm = 'barring';
clientUuid = 'bah';
protocol = 'front';

    const getAdminRealmsRealmClientsClientUuidProtocolMappersProtocolProtocolResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidProtocolMappersProtocolProtocol(realm,
    clientUuid,
    protocol,);

    /**
     * Push the client&#x27;s revocation policy to its admin URL If the client has an admin URL, push revocation policy to it.
     */
    
    const postAdminRealmsRealmClientsClientUuidPushRevocationResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidPushRevocation(realm,
    clientUuid,);

    /**
     * Generate a new registration access token for the client
     */
    
    const postAdminRealmsRealmClientsClientUuidRegistrationAccessTokenResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidRegistrationAccessToken(realm,
    clientUuid,);

    /**
     * Get all roles for the realm or client
     */
    realm = true;
clientUuid = true;

    const getAdminRealmsRealmClientsClientUuidRolesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidRoles(realm,
    clientUuid,);

    /**
     * Create a new role for the realm or client
     */
    roleRepresentation = {
id: 'boo',
name: 'outside',
description: 'disarm',
scopeParamRequired: true,
composite: true,
composites: {
realm: [],
client: {

},
application: {

},

},
clientRole: true,
containerId: 'as',
attributes: {

},

};

    const postAdminRealmsRealmClientsClientUuidRolesResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidRoles(realm,
    clientUuid,
    roleRepresentation,);

    /**
     * Get a role by name
     */
    realm = 'replacement';
clientUuid = 'behind';
roleName = 'augment';

    const getAdminRealmsRealmClientsClientUuidRolesRoleNameResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidRolesRoleName(realm,
    clientUuid,
    roleName,);

    /**
     * Update a role by name
     */
    realm = 'smarten';
clientUuid = 'that';
roleName = 'enthusiastically';
roleRepresentation = {
id: 'valuable',
name: 'known',
description: 'midst',
scopeParamRequired: false,
composite: true,
composites: {
realm: [],
client: {

},
application: {

},

},
clientRole: true,
containerId: 'abaft',
attributes: {

},

};

    const putAdminRealmsRealmClientsClientUuidRolesRoleNameResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmClientsClientUuidRolesRoleName(realm,
    clientUuid,
    roleName,
    roleRepresentation,);

    /**
     * Delete a role by name
     */
    realm = 'fully';
clientUuid = 'experienced';
roleName = 'moisten';

    const deleteAdminRealmsRealmClientsClientUuidRolesRoleNameResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientsClientUuidRolesRoleName(realm,
    clientUuid,
    roleName,);

    /**
     * Get composites of the role
     */
    realm = 'petticoat';
clientUuid = 'igloo';
roleName = 'between';

    const getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidRolesRoleNameComposites(realm,
    clientUuid,
    roleName,);

    /**
     * Add a composite to the role
     */
    realm = 'worriedly';
clientUuid = 'duh';
roleName = 'impeccable';
roleRepresentation = [];

    const postAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidRolesRoleNameComposites(realm,
    clientUuid,
    roleName,
    roleRepresentation,);

    /**
     * Remove roles from the role&#x27;s composite
     */
    realm = 'ecstatic';
clientUuid = 'pocket-watch';
roleName = 'rubbery';
roleRepresentation = [];

    const deleteAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientsClientUuidRolesRoleNameComposites(realm,
    clientUuid,
    roleName,
    roleRepresentation,);

    /**
     * Get client-level roles for the client that are in the role&#x27;s composite
     */
    realm = 'interesting';
clientUuid = 'ouch';
roleName = 'or';
targetClientUuid = 'however';

    const getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesClientsTargetClientUuidResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesClientsTargetClientUuid(realm,
    clientUuid,
    roleName,
    targetClientUuid,);

    /**
     * Get realm-level roles of the role&#x27;s composite
     */
    realm = 'hm';
clientUuid = 'glum';
roleName = 'since';

    const getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesRealmResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesRealm(realm,
    clientUuid,
    roleName,);

    /**
     * Returns a stream of groups that have the specified role name
     */
    realm = 'blind';
clientUuid = 'publicity';
roleName = 'vacantly';

    const getAdminRealmsRealmClientsClientUuidRolesRoleNameGroupsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidRolesRoleNameGroups(realm,
    clientUuid,
    roleName,);

    /**
     * Return object stating whether role Authorization permissions have been initialized or not and a reference
     */
    realm = 'deprave';
clientUuid = 'between';
roleName = 'boohoo';

    const getAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissions(realm,
    clientUuid,
    roleName,);

    /**
     * Return object stating whether role Authorization permissions have been initialized or not and a reference
     */
    realm = 'telescope';
clientUuid = 'anti';
roleName = 'pish';
managementPermissionReference = {
enabled: false,
resource: 'unblinking',
scopePermissions: {

},

};

    const putAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissionsResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissions(realm,
    clientUuid,
    roleName,
    managementPermissionReference,);

    /**
     * Returns a stream of users that have the specified role name.
     */
    realm = 'parched';
clientUuid = 'who';
roleName = 'amid';

    const getAdminRealmsRealmClientsClientUuidRolesRoleNameUsersResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidRolesRoleNameUsers(realm,
    clientUuid,
    roleName,);

    /**
     * Get all scope mappings for the client
     */
    
    const getAdminRealmsRealmClientsClientUuidScopeMappingsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidScopeMappings(realm,
    clientUuid,);

    /**
     * Get the roles associated with a client&#x27;s scope Returns roles for the client.
     */
    
    const getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClient(realm,
    clientUuid,
    client,);

    /**
     * Add client-level roles to the client&#x27;s scope
     */
    roleRepresentation = [];

    const postAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidScopeMappingsClientsClient(realm,
    clientUuid,
    client,
    roleRepresentation,);

    /**
     * Remove client-level roles from the client&#x27;s scope.
     */
    roleRepresentation = [];

    const deleteAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientsClientUuidScopeMappingsClientsClient(realm,
    clientUuid,
    client,
    roleRepresentation,);

    /**
     * The available client-level roles Returns the roles for the client that can be associated with the client&#x27;s scope
     */
    
    const getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientAvailableResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientAvailable(realm,
    clientUuid,
    client,);

    /**
     * Get effective client roles Returns the roles for the client that are associated with the client&#x27;s scope.
     */
    client = true;

    const getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientCompositeResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientComposite(realm,
    clientUuid,
    client,);

    /**
     * Get realm-level roles associated with the client&#x27;s scope
     */
    
    const getAdminRealmsRealmClientsClientUuidScopeMappingsRealmResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidScopeMappingsRealm(realm,
    clientUuid,);

    /**
     * Add a set of realm-level roles to the client&#x27;s scope
     */
    roleRepresentation = [];

    const postAdminRealmsRealmClientsClientUuidScopeMappingsRealmResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidScopeMappingsRealm(realm,
    clientUuid,
    roleRepresentation,);

    /**
     * Remove a set of realm-level roles from the client&#x27;s scope
     */
    roleRepresentation = [];

    const deleteAdminRealmsRealmClientsClientUuidScopeMappingsRealmResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientsClientUuidScopeMappingsRealm(realm,
    clientUuid,
    roleRepresentation,);

    /**
     * Get realm-level roles that are available to attach to this client&#x27;s scope
     */
    
    const getAdminRealmsRealmClientsClientUuidScopeMappingsRealmAvailableResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidScopeMappingsRealmAvailable(realm,
    clientUuid,);

    /**
     * Get effective realm-level roles associated with the client’s scope What this does is recurse any composite roles associated with the client’s scope and adds the roles to this lists.
     */
    realm = true;

    const getAdminRealmsRealmClientsClientUuidScopeMappingsRealmCompositeResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidScopeMappingsRealmComposite(realm,
    clientUuid,);

    /**
     * Get a user dedicated to the service account
     */
    
    const getAdminRealmsRealmClientsClientUuidServiceAccountUserResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidServiceAccountUser(realm,
    clientUuid,);

    /**
     * Get application session count Returns a number of user sessions associated with this client { &quot;count&quot;: number }
     */
    
    const getAdminRealmsRealmClientsClientUuidSessionCountResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidSessionCount(realm,
    clientUuid,);

    /**
     * Test if registered cluster nodes are available Tests availability by sending &#x27;ping&#x27; request to all cluster nodes.
     */
    
    const getAdminRealmsRealmClientsClientUuidTestNodesAvailableResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidTestNodesAvailable(realm,
    clientUuid,);

    /**
     * Get user sessions for client. Returns a list of user sessions associated with this client.

     */
    realm = 4711386877473066;
clientUuid = 6055183439070288;

    const getAdminRealmsRealmClientsClientUuidUserSessionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidUserSessions(realm,
    clientUuid,);

    /**
     * 
     */
    realm = 'final';

    const getAdminRealmsRealmComponentsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmComponents(realm,);

    /**
     * 
     */
    componentRepresentation = {
id: 'new',
name: 'provided',
providerId: 'drat',
providerType: 'beard',
parentId: 'blindly',
subType: 'rosemary',
config: {

},

};

    const postAdminRealmsRealmComponentsResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmComponents(realm,
    componentRepresentation,);

    /**
     * 
     */
    realm = 'to';
id = 'transom';

    const getAdminRealmsRealmComponentsIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmComponentsId(realm,
    id,);

    /**
     * 
     */
    realm = 'yuck';
id = 'welcome';
componentRepresentation = {
id: 'fooey',
name: 'jubilant',
providerId: 'lumbering',
providerType: 'ouch',
parentId: 'apologise',
subType: 'jealously',
config: {

},

};

    const putAdminRealmsRealmComponentsIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmComponentsId(realm,
    id,
    componentRepresentation,);

    /**
     * 
     */
    realm = 'flustered';
id = 'hence';

    const deleteAdminRealmsRealmComponentsIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmComponentsId(realm,
    id,);

    /**
     * List of subcomponent types that are available to configure for a particular parent component.
     */
    realm = 't-shirt';
id = 'gosh';

    const getAdminRealmsRealmComponentsIdSubComponentTypesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmComponentsIdSubComponentTypes(realm,
    id,);

    /**
     * 
     */
    
    const getAdminRealmsRealmCredentialRegistratorsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmCredentialRegistrators(realm,);

    /**
     * Get realm default client scopes. Only name and ids are returned.
     */
    
    const getAdminRealmsRealmDefaultDefaultClientScopesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmDefaultDefaultClientScopes(realm,);

    /**
     * 
     */
    realm = 'before';
clientScopeId = 'angelic';

    const putAdminRealmsRealmDefaultDefaultClientScopesClientScopeIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmDefaultDefaultClientScopesClientScopeId(realm,
    clientScopeId,);

    /**
     * 
     */
    realm = 'wise';
clientScopeId = 'below';

    const deleteAdminRealmsRealmDefaultDefaultClientScopesClientScopeIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmDefaultDefaultClientScopesClientScopeId(realm,
    clientScopeId,);

    /**
     * Get group hierarchy.  Only name and ids are returned.
     */
    
    const getAdminRealmsRealmDefaultGroupsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmDefaultGroups(realm,);

    /**
     * 
     */
    realm = 'acidly';
groupId = 'gasp';

    const putAdminRealmsRealmDefaultGroupsGroupIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmDefaultGroupsGroupId(realm,
    groupId,);

    /**
     * 
     */
    realm = 'including';
groupId = 'dress';

    const deleteAdminRealmsRealmDefaultGroupsGroupIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmDefaultGroupsGroupId(realm,
    groupId,);

    /**
     * Get realm optional client scopes. Only name and ids are returned.
     */
    
    const getAdminRealmsRealmDefaultOptionalClientScopesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmDefaultOptionalClientScopes(realm,);

    /**
     * 
     */
    realm = 'downshift';
clientScopeId = 'blindly';

    const putAdminRealmsRealmDefaultOptionalClientScopesClientScopeIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmDefaultOptionalClientScopesClientScopeId(realm,
    clientScopeId,);

    /**
     * 
     */
    realm = 'often';
clientScopeId = 'deafening';

    const deleteAdminRealmsRealmDefaultOptionalClientScopesClientScopeIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmDefaultOptionalClientScopesClientScopeId(realm,
    clientScopeId,);

    /**
     * Get events Returns all events, or filters them based on URL query parameters listed here
     */
    realm = 'the';

    const getAdminRealmsRealmEventsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmEvents(realm,);

    /**
     * Delete all events
     */
    
    const deleteAdminRealmsRealmEventsResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmEvents(realm,);

    /**
     * Get the events provider configuration Returns JSON object with events provider configuration
     */
    
    const getAdminRealmsRealmEventsConfigResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmEventsConfig(realm,);

    /**
     * 
     */
    realmEventsConfigRepresentation = {
eventsEnabled: false,
eventsExpiration: 7625442471561093,
eventsListeners: [],
enabledEventTypes: [],
adminEventsEnabled: false,
adminEventsDetailsEnabled: false,

};

    const putAdminRealmsRealmEventsConfigResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmEventsConfig(realm,
    realmEventsConfigRepresentation,);

    /**
     * 
     */
    realm = 'knavishly';
path = 'pfft';

    const getAdminRealmsRealmGroupByPathPathResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmGroupByPathPath(realm,
    path,);

    /**
     * Get group hierarchy.  Only &#x60;name&#x60; and &#x60;id&#x60; are returned.  &#x60;subGroups&#x60; are only returned when using the &#x60;search&#x60; or &#x60;q&#x60; parameter. If none of these parameters is provided, the top-level groups are returned without &#x60;subGroups&#x60; being filled.
     */
    realm = true;

    const getAdminRealmsRealmGroupsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmGroups(realm,);

    /**
     * create or add a top level realm groupSet or create child.
     */
    groupRepresentation = {
id: 'times',
name: 'pupil',
description: 'whoever',
path: 'lazily',
parentId: 'generally',
subGroupCount: 947505258352204,
subGroups: [],
attributes: {

},
realmRoles: [],
clientRoles: {

},
access: {

},

};

    const postAdminRealmsRealmGroupsResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmGroups(realm,
    groupRepresentation,);

    /**
     * Returns the groups counts.
     */
    realm = 'till';

    const getAdminRealmsRealmGroupsCountResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmGroupsCount(realm,);

    /**
     * 
     */
    
    const getAdminRealmsRealmGroupsGroupIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmGroupsGroupId(realm,
    groupId,);

    /**
     * Update group, ignores subgroups.
     */
    groupRepresentation = {
id: 'milestone',
name: 'ridge',
description: 'which',
path: 'regarding',
parentId: 'greatly',
subGroupCount: 8073814849394140,
subGroups: [],
attributes: {

},
realmRoles: [],
clientRoles: {

},
access: {

},

};

    const putAdminRealmsRealmGroupsGroupIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmGroupsGroupId(realm,
    groupId,
    groupRepresentation,);

    /**
     * 
     */
    
    const deleteAdminRealmsRealmGroupsGroupIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmGroupsGroupId(realm,
    groupId,);

    /**
     * Return a paginated list of subgroups that have a parent group corresponding to the group on the URL
     */
    
    const getAdminRealmsRealmGroupsGroupIdChildrenResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmGroupsGroupIdChildren(realm,
    groupId,);

    /**
     * Set or create child.
     */
    groupRepresentation = {
id: 'ethyl',
name: 'an',
description: 'since',
path: 'instead',
parentId: 'gadzooks',
subGroupCount: 6343310069193872,
subGroups: [],
attributes: {

},
realmRoles: [],
clientRoles: {

},
access: {

},

};

    const postAdminRealmsRealmGroupsGroupIdChildrenResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmGroupsGroupIdChildren(realm,
    groupId,
    groupRepresentation,);

    /**
     * Return object stating whether client Authorization permissions have been initialized or not and a reference
     */
    
    const getAdminRealmsRealmGroupsGroupIdManagementPermissionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmGroupsGroupIdManagementPermissions(realm,
    groupId,);

    /**
     * Return object stating whether client Authorization permissions have been initialized or not and a reference
     */
    managementPermissionReference = {
enabled: false,
resource: 'justly',
scopePermissions: {

},

};

    const putAdminRealmsRealmGroupsGroupIdManagementPermissionsResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmGroupsGroupIdManagementPermissions(realm,
    groupId,
    managementPermissionReference,);

    /**
     * Get users Returns a stream of users, filtered according to query parameters
     */
    groupId = true;

    const getAdminRealmsRealmGroupsGroupIdMembersResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmGroupsGroupIdMembers(realm,
    groupId,);

    /**
     * Get role mappings
     */
    
    const getAdminRealmsRealmGroupsGroupIdRoleMappingsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmGroupsGroupIdRoleMappings(realm,
    groupId,);

    /**
     * Get client-level role mappings for the user or group, and the app
     */
    
    const getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientId(realm,
    groupId,
    clientId,);

    /**
     * Add client-level roles to the user or group role mapping
     */
    roleRepresentation = [];

    const postAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientId(realm,
    groupId,
    clientId,
    roleRepresentation,);

    /**
     * Delete client-level roles from user or group role mapping
     */
    roleRepresentation = [];

    const deleteAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientId(realm,
    groupId,
    clientId,
    roleRepresentation,);

    /**
     * Get available client-level roles that can be mapped to the user or group
     */
    
    const getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdAvailableResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdAvailable(realm,
    groupId,
    clientId,);

    /**
     * Get effective client-level role mappings This recurses any composite roles
     */
    groupId = true;
clientId = true;

    const getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdCompositeResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdComposite(realm,
    groupId,
    clientId,);

    /**
     * Get realm-level role mappings
     */
    
    const getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmGroupsGroupIdRoleMappingsRealm(realm,
    groupId,);

    /**
     * Add realm-level role mappings to the user
     */
    roleRepresentation = [];

    const postAdminRealmsRealmGroupsGroupIdRoleMappingsRealmResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmGroupsGroupIdRoleMappingsRealm(realm,
    groupId,
    roleRepresentation,);

    /**
     * Delete realm-level role mappings
     */
    roleRepresentation = [];

    const deleteAdminRealmsRealmGroupsGroupIdRoleMappingsRealmResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmGroupsGroupIdRoleMappingsRealm(realm,
    groupId,
    roleRepresentation,);

    /**
     * Get realm-level roles that can be mapped
     */
    
    const getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmAvailableResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmAvailable(realm,
    groupId,);

    /**
     * Get effective realm-level role mappings This will recurse all composite roles to get the result.
     */
    realm = true;
groupId = true;

    const getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmCompositeResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmComposite(realm,
    groupId,);

    /**
     * Import identity provider from JSON body
     */
    postAdminRealmsRealmIdentityProviderImportConfigBody = {

};

    const postAdminRealmsRealmIdentityProviderImportConfigResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmIdentityProviderImportConfig(realm,
    postAdminRealmsRealmIdentityProviderImportConfigBody,);

    /**
     * List identity providers
     */
    realm = true;

    const getAdminRealmsRealmIdentityProviderInstancesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmIdentityProviderInstances(realm,);

    /**
     * Create a new identity provider
     */
    identityProviderRepresentation = {
alias: 'technologist',
displayName: 'tenement',
internalId: 'phooey',
providerId: 'minty',
enabled: false,
updateProfileFirstLoginMode: 'worth',
trustEmail: true,
storeToken: true,
addReadTokenRoleOnCreate: true,
authenticateByDefault: true,
linkOnly: true,
hideOnLogin: false,
firstBrokerLoginFlowAlias: 'fatally',
postBrokerLoginFlowAlias: 'comestible',
organizationId: 'which',
config: {

},
types: [],
updateProfileFirstLogin: true,

};

    const postAdminRealmsRealmIdentityProviderInstancesResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmIdentityProviderInstances(realm,
    identityProviderRepresentation,);

    /**
     * Get the identity provider
     */
    
    const getAdminRealmsRealmIdentityProviderInstancesAliasResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmIdentityProviderInstancesAlias(realm,
    alias,);

    /**
     * Update the identity provider
     */
    identityProviderRepresentation = {
alias: 'between',
displayName: 'strong',
internalId: 'to',
providerId: 'how',
enabled: true,
updateProfileFirstLoginMode: 'bravely',
trustEmail: false,
storeToken: false,
addReadTokenRoleOnCreate: true,
authenticateByDefault: true,
linkOnly: false,
hideOnLogin: false,
firstBrokerLoginFlowAlias: 'daintily',
postBrokerLoginFlowAlias: 'winding',
organizationId: 'woot',
config: {

},
types: [],
updateProfileFirstLogin: false,

};

    const putAdminRealmsRealmIdentityProviderInstancesAliasResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmIdentityProviderInstancesAlias(realm,
    alias,
    identityProviderRepresentation,);

    /**
     * Delete the identity provider
     */
    
    const deleteAdminRealmsRealmIdentityProviderInstancesAliasResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmIdentityProviderInstancesAlias(realm,
    alias,);

    /**
     * Export public broker configuration for identity provider
     */
    realm = 'executor';
alias = 'as';

    const getAdminRealmsRealmIdentityProviderInstancesAliasExportResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmIdentityProviderInstancesAliasExport(realm,
    alias,);

    /**
     * Return object stating whether client Authorization permissions have been initialized or not and a reference
     */
    
    const getAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissions(realm,
    alias,);

    /**
     * Return object stating whether client Authorization permissions have been initialized or not and a reference
     */
    managementPermissionReference = {
enabled: true,
resource: 'which',
scopePermissions: {

},

};

    const putAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissionsResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissions(realm,
    alias,
    managementPermissionReference,);

    /**
     * Get mapper types for identity provider
     */
    
    const getAdminRealmsRealmIdentityProviderInstancesAliasMapperTypesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmIdentityProviderInstancesAliasMapperTypes(realm,
    alias,);

    /**
     * Get mappers for identity provider
     */
    
    const getAdminRealmsRealmIdentityProviderInstancesAliasMappersResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmIdentityProviderInstancesAliasMappers(realm,
    alias,);

    /**
     * Add a mapper to identity provider
     */
    identityProviderMapperRepresentation = {
id: 'over',
name: 'tune',
identityProviderAlias: 'rundown',
identityProviderMapper: 'until',
config: {

},

};

    const postAdminRealmsRealmIdentityProviderInstancesAliasMappersResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmIdentityProviderInstancesAliasMappers(realm,
    alias,
    identityProviderMapperRepresentation,);

    /**
     * Get mapper by id for the identity provider
     */
    realm = 'ring';
alias = 'or';
id = 'without';

    const getAdminRealmsRealmIdentityProviderInstancesAliasMappersIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmIdentityProviderInstancesAliasMappersId(realm,
    alias,
    id,);

    /**
     * Update a mapper for the identity provider
     */
    realm = 'hence';
alias = 'pace';
id = 'embalm';
identityProviderMapperRepresentation = {
id: 'as',
name: 'vista',
identityProviderAlias: 'midst',
identityProviderMapper: 'but',
config: {

},

};

    const putAdminRealmsRealmIdentityProviderInstancesAliasMappersIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmIdentityProviderInstancesAliasMappersId(realm,
    alias,
    id,
    identityProviderMapperRepresentation,);

    /**
     * Delete a mapper for the identity provider
     */
    realm = 'boring';
alias = 'space';
id = 'within';

    const deleteAdminRealmsRealmIdentityProviderInstancesAliasMappersIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmIdentityProviderInstancesAliasMappersId(realm,
    alias,
    id,);

    /**
     * Reaload keys for the identity provider if the provider supports it, &quot;true&quot; is returned if reload was performed, &quot;false&quot; if not.
     */
    
    const getAdminRealmsRealmIdentityProviderInstancesAliasReloadKeysResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmIdentityProviderInstancesAliasReloadKeys(realm,
    alias,);

    /**
     * Get the identity provider factory for that provider id
     */
    realm = 'debit';
providerId = 'very';

    const getAdminRealmsRealmIdentityProviderProvidersProviderIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmIdentityProviderProvidersProviderId(realm,
    providerId,);

    /**
     * Uploads a certificate, prepares the jwks or public key associated, and returns the certificate representation.
     */
    
    const postAdminRealmsRealmIdentityProviderUploadCertificateResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmIdentityProviderUploadCertificate(realm,);

    /**
     * 
     */
    
    const getAdminRealmsRealmKeysResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmKeys(realm,);

    /**
     * 
     */
    
    const getAdminRealmsRealmLocalizationResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmLocalization(realm,);

    /**
     * 
     */
    realm = 'fluffy';
locale = 'hassle';

    const getAdminRealmsRealmLocalizationLocaleResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmLocalizationLocale(realm,
    locale,);

    /**
     * Import localization from uploaded JSON file
     */
    realm = 'absentmindedly';
locale = 'querulous';
postAdminRealmsRealmLocalizationLocaleBody = {

};

    const postAdminRealmsRealmLocalizationLocaleResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmLocalizationLocale(realm,
    locale,
    postAdminRealmsRealmLocalizationLocaleBody,);

    /**
     * 
     */
    realm = 'although';
locale = 'actually';

    const deleteAdminRealmsRealmLocalizationLocaleResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmLocalizationLocale(realm,
    locale,);

    /**
     * 
     */
    realm = 'obesity';
locale = 'more';
key = 'empty';

    const getAdminRealmsRealmLocalizationLocaleKeyResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmLocalizationLocaleKey(realm,
    locale,
    key,);

    /**
     * 
     */
    realm = 'than';
locale = 'pfft';
key = 'apropos';
putAdminRealmsRealmLocalizationLocaleKeyBody = 'finally';

    const putAdminRealmsRealmLocalizationLocaleKeyResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmLocalizationLocaleKey(realm,
    locale,
    key,
    putAdminRealmsRealmLocalizationLocaleKeyBody,);

    /**
     * 
     */
    realm = 'intrepid';
locale = 'mockingly';
key = 'lovely';

    const deleteAdminRealmsRealmLocalizationLocaleKeyResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmLocalizationLocaleKey(realm,
    locale,
    key,);

    /**
     * Removes all user sessions.
     */
    
    const postAdminRealmsRealmLogoutAllResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmLogoutAll(realm,);

    /**
     * Returns a paginated list of organizations filtered according to the specified parameters
     */
    realm = true;

    const getAdminRealmsRealmOrganizationsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizations(realm,);

    /**
     * Creates a new organization
     */
    organizationRepresentation = {
id: 'even',
name: 'abaft',
alias: 'kosher',
enabled: false,
description: 'because',
redirectUrl: 'palate',
attributes: {

},
domains: [],
members: [],
identityProviders: [],
groups: [],

};

    const postAdminRealmsRealmOrganizationsResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmOrganizations(realm,
    organizationRepresentation,);

    /**
     * Returns the organizations counts.
     */
    realm = true;

    const getAdminRealmsRealmOrganizationsCountResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsCount(realm,);

    /**
     * Returns the organizations associated with the user that has the specified id
     */
    realm = 'boo';
memberId = 'voluntarily';

    const getAdminRealmsRealmOrganizationsMembersMemberIdOrganizationsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsMembersMemberIdOrganizations(realm,
    memberId,);

    /**
     * Returns the organization representation
     */
    
    const getAdminRealmsRealmOrganizationsOrgIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgId(realm,
    orgId,);

    /**
     * Updates the organization
     */
    organizationRepresentation = {
id: 'favorable',
name: 'aw',
alias: 'yippee',
enabled: true,
description: 'which',
redirectUrl: 'circa',
attributes: {

},
domains: [],
members: [],
identityProviders: [],
groups: [],

};

    const putAdminRealmsRealmOrganizationsOrgIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmOrganizationsOrgId(realm,
    orgId,
    organizationRepresentation,);

    /**
     * Deletes the organization
     */
    
    const deleteAdminRealmsRealmOrganizationsOrgIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmOrganizationsOrgId(realm,
    orgId,);

    /**
     * Get organization groups
     */
    realm = true;

    const getAdminRealmsRealmOrganizationsOrgIdGroupsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdGroups(realm,
    orgId,);

    /**
     * Creates a new top-level group or moves an existing group to top-level
     */
    groupRepresentation = {
id: 'internalise',
name: 'uncork',
description: 'that',
path: 'buzzing',
parentId: 'defrag',
subGroupCount: 352167817701241,
subGroups: [],
attributes: {

},
realmRoles: [],
clientRoles: {

},
access: {

},

};

    const postAdminRealmsRealmOrganizationsOrgIdGroupsResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmOrganizationsOrgIdGroups(realm,
    orgId,
    groupRepresentation,);

    /**
     * Get organization group by path
     */
    realm = 'gigantic';
orgId = 'powerful';
path = 'abnormally';

    const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupByPathPathResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdGroupsGroupByPathPath(realm,
    orgId,
    path,);

    /**
     * Get organization group representation
     */
    realm = true;
groupId = true;

    const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdGroupsGroupId(realm,
    orgId,
    groupId,);

    /**
     * Update organization group
     */
    groupRepresentation = {
id: 'venom',
name: 'nor',
description: 'restructure',
path: 'deceivingly',
parentId: 'cook',
subGroupCount: 6772981731733025,
subGroups: [],
attributes: {

},
realmRoles: [],
clientRoles: {

},
access: {

},

};

    const putAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmOrganizationsOrgIdGroupsGroupId(realm,
    orgId,
    groupId,
    groupRepresentation,);

    /**
     * Delete the organization group
     */
    
    const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupId(realm,
    orgId,
    groupId,);

    /**
     * Get subgroups of this organization group
     */
    orgId = true;

    const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildrenResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildren(realm,
    orgId,
    groupId,);

    /**
     * Create or move a subgroup
     */
    groupRepresentation = {
id: 'where',
name: 'scarcely',
description: 'yippee',
path: 'overconfidently',
parentId: 'near',
subGroupCount: 5366086234907172,
subGroups: [],
attributes: {

},
realmRoles: [],
clientRoles: {

},
access: {

},

};

    const postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildrenResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildren(realm,
    orgId,
    groupId,
    groupRepresentation,);

    /**
     * Get members of this organization group
     */
    orgId = true;
groupId = true;

    const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembers(realm,
    orgId,
    groupId,);

    /**
     * Add a user to this organization group
     */
    realm = 'really';
orgId = 'cluttered';
groupId = 'jam-packed';
userId = 'recklessly';

    const putAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserId(realm,
    orgId,
    groupId,
    userId,);

    /**
     * Remove a user from this organization group
     */
    realm = 'afore';
orgId = 'above';
groupId = 'ascertain';
userId = 'apropos';

    const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserId(realm,
    orgId,
    groupId,
    userId,);

    /**
     * Get role mappings
     */
    
    const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappings(realm,
    orgId,
    groupId,);

    /**
     * Get client-level role mappings for the user or group, and the app
     */
    
    const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientId(realm,
    orgId,
    groupId,
    clientId,);

    /**
     * Add client-level roles to the user or group role mapping
     */
    roleRepresentation = [];

    const postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientId(realm,
    orgId,
    groupId,
    clientId,
    roleRepresentation,);

    /**
     * Delete client-level roles from user or group role mapping
     */
    roleRepresentation = [];

    const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientId(realm,
    orgId,
    groupId,
    clientId,
    roleRepresentation,);

    /**
     * Get available client-level roles that can be mapped to the user or group
     */
    
    const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdAvailableResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdAvailable(realm,
    orgId,
    groupId,
    clientId,);

    /**
     * Get effective client-level role mappings This recurses any composite roles
     */
    realm = true;
orgId = true;
groupId = true;
clientId = true;

    const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdCompositeResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdComposite(realm,
    orgId,
    groupId,
    clientId,);

    /**
     * Get realm-level role mappings
     */
    
    const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealm(realm,
    orgId,
    groupId,);

    /**
     * Add realm-level role mappings to the user
     */
    roleRepresentation = [];

    const postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealm(realm,
    orgId,
    groupId,
    roleRepresentation,);

    /**
     * Delete realm-level role mappings
     */
    roleRepresentation = [];

    const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealm(realm,
    orgId,
    groupId,
    roleRepresentation,);

    /**
     * Get realm-level roles that can be mapped
     */
    
    const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmAvailableResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmAvailable(realm,
    orgId,
    groupId,);

    /**
     * Get effective realm-level role mappings This will recurse all composite roles to get the result.
     */
    realm = true;
orgId = true;
groupId = true;

    const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmCompositeResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmComposite(realm,
    orgId,
    groupId,);

    /**
     * Returns all identity providers associated with the organization
     */
    
    const getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdIdentityProviders(realm,
    orgId,);

    /**
     * Adds the identity provider with the specified id to the organization
     */
    postAdminRealmsRealmOrganizationsOrgIdIdentityProvidersBody = 'attest';

    const postAdminRealmsRealmOrganizationsOrgIdIdentityProvidersResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmOrganizationsOrgIdIdentityProviders(realm,
    orgId,
    postAdminRealmsRealmOrganizationsOrgIdIdentityProvidersBody,);

    /**
     * Returns the identity provider associated with the organization that has the specified alias
     */
    realm = 'patiently';
orgId = 'carpool';
alias = 'how';

    const getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAlias(realm,
    orgId,
    alias,);

    /**
     * Removes the identity provider with the specified alias from the organization
     */
    realm = 'meaningfully';
orgId = 'smooth';
alias = 'so';

    const deleteAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAlias(realm,
    orgId,
    alias,);

    /**
     * Returns organization groups for the identity provider
     */
    realm = 'good';
orgId = 'unless';
alias = 'how';

    const getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasGroupsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasGroups(realm,
    orgId,
    alias,);

    /**
     * Get invitations for the organization
     */
    realm = 'strange';
orgId = 'pike';

    const getAdminRealmsRealmOrganizationsOrgIdInvitationsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdInvitations(realm,
    orgId,);

    /**
     * Get invitation by ID
     */
    realm = 'descendant';
orgId = 'pro';
id = 'inventory';

    const getAdminRealmsRealmOrganizationsOrgIdInvitationsIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdInvitationsId(realm,
    orgId,
    id,);

    /**
     * Delete an invitation
     */
    realm = 'unhappy';
orgId = 'uh-huh';
id = 'folklore';

    const deleteAdminRealmsRealmOrganizationsOrgIdInvitationsIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmOrganizationsOrgIdInvitationsId(realm,
    orgId,
    id,);

    /**
     * Resend an invitation
     */
    realm = 'trash';
orgId = 'whenever';
id = 'axe';

    const postAdminRealmsRealmOrganizationsOrgIdInvitationsIdResendResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmOrganizationsOrgIdInvitationsIdResend(realm,
    orgId,
    id,);

    /**
     * Returns a paginated list of organization members filtered according to the specified parameters
     */
    
    const getAdminRealmsRealmOrganizationsOrgIdMembersResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdMembers(realm,
    orgId,);

    /**
     * Adds the user with the specified id as a member of the organization
     */
    postAdminRealmsRealmOrganizationsOrgIdMembersBody = 'considering';

    const postAdminRealmsRealmOrganizationsOrgIdMembersResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmOrganizationsOrgIdMembers(realm,
    orgId,
    postAdminRealmsRealmOrganizationsOrgIdMembersBody,);

    /**
     * Returns number of members in the organization.
     */
    
    const getAdminRealmsRealmOrganizationsOrgIdMembersCountResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdMembersCount(realm,
    orgId,);

    /**
     * Invites an existing user to the organization, using the specified user id
     */
    postAdminRealmsRealmOrganizationsOrgIdMembersInviteExistingUserBody = {
id: 'yowza',

};

    const postAdminRealmsRealmOrganizationsOrgIdMembersInviteExistingUserResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmOrganizationsOrgIdMembersInviteExistingUser(realm,
    orgId,
    postAdminRealmsRealmOrganizationsOrgIdMembersInviteExistingUserBody,);

    /**
     * Invites an existing user or sends a registration link to a new user, based on the provided e-mail address.
     */
    postAdminRealmsRealmOrganizationsOrgIdMembersInviteUserBody = {
email: 'unique',
firstName: 'cross-contamination',
lastName: 'ouch',

};

    const postAdminRealmsRealmOrganizationsOrgIdMembersInviteUserResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmOrganizationsOrgIdMembersInviteUser(realm,
    orgId,
    postAdminRealmsRealmOrganizationsOrgIdMembersInviteUserBody,);

    /**
     * Returns the member of the organization with the specified id
     */
    realm = 'yippee';
orgId = 'why';
memberId = 'sunbeam';

    const getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdMembersMemberId(realm,
    orgId,
    memberId,);

    /**
     * Removes the user with the specified id from the organization
     */
    realm = 'coordination';
orgId = 'sailor';
memberId = 'geez';

    const deleteAdminRealmsRealmOrganizationsOrgIdMembersMemberIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmOrganizationsOrgIdMembersMemberId(realm,
    orgId,
    memberId,);

    /**
     * Returns the organization group memberships for a member with the specified id
     */
    realm = 'hm';
orgId = 'proliferate';
memberId = 'unzip';

    const getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdGroupsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdGroups(realm,
    orgId,
    memberId,);

    /**
     * Returns the organizations associated with the user that has the specified id
     */
    realm = 'briefly';
orgId = 'pave';
memberId = 'famously';

    const getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdOrganizationsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdOrganizations(realm,
    orgId,
    memberId,);

    /**
     * Partial export of existing realm into a JSON file.
     */
    realm = true;

    const postAdminRealmsRealmPartialExportResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmPartialExport(realm,);

    /**
     * Partial import from a JSON file to an existing realm.
     */
    postAdminRealmsRealmPartialImportBody = 'midst';

    const postAdminRealmsRealmPartialImportResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmPartialImport(realm,
    postAdminRealmsRealmPartialImportBody,);

    /**
     * Push the realm&#x27;s revocation policy to any client that has an admin url associated with it.
     */
    
    const postAdminRealmsRealmPushRevocationResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmPushRevocation(realm,);

    /**
     * Get all roles for the realm or client
     */
    
    const getAdminRealmsRealmRolesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRoles(realm,);

    /**
     * Create a new role for the realm or client
     */
    roleRepresentation = {
id: 'demob',
name: 'recklessly',
description: 'highlight',
scopeParamRequired: true,
composite: false,
composites: {
realm: [],
client: {

},
application: {

},

},
clientRole: true,
containerId: 'nervously',
attributes: {

},

};

    const postAdminRealmsRealmRolesResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmRoles(realm,
    roleRepresentation,);

    /**
     * Get a specific role&#x27;s representation
     */
    realm = 'sparkling';
roleId = 'huzzah';

    const getAdminRealmsRealmRolesByIdRoleIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesByIdRoleId(realm,
    roleId,);

    /**
     * Update the role
     */
    realm = 'once';
roleId = 'absentmindedly';
roleRepresentation = {
id: 'because',
name: 'surprise',
description: 'intermix',
scopeParamRequired: true,
composite: true,
composites: {
realm: [],
client: {

},
application: {

},

},
clientRole: true,
containerId: 'efface',
attributes: {

},

};

    const putAdminRealmsRealmRolesByIdRoleIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmRolesByIdRoleId(realm,
    roleId,
    roleRepresentation,);

    /**
     * Delete the role
     */
    realm = 'drum';
roleId = 'concerning';

    const deleteAdminRealmsRealmRolesByIdRoleIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmRolesByIdRoleId(realm,
    roleId,);

    /**
     * Get role&#x27;s children Returns a set of role&#x27;s children provided the role is a composite.
     */
    realm = 'belabor';
roleId = 'though';

    const getAdminRealmsRealmRolesByIdRoleIdCompositesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesByIdRoleIdComposites(realm,
    roleId,);

    /**
     * Make the role a composite role by associating some child roles
     */
    realm = 'inferior';
roleId = 'where';
roleRepresentation = [];

    const postAdminRealmsRealmRolesByIdRoleIdCompositesResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmRolesByIdRoleIdComposites(realm,
    roleId,
    roleRepresentation,);

    /**
     * Remove a set of roles from the role&#x27;s composite
     */
    realm = 'where';
roleId = 'scarily';
roleRepresentation = [];

    const deleteAdminRealmsRealmRolesByIdRoleIdCompositesResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmRolesByIdRoleIdComposites(realm,
    roleId,
    roleRepresentation,);

    /**
     * Get client-level roles for the client that are in the role&#x27;s composite
     */
    realm = 'along';
roleId = 'lined';
clientUuid = 'materialise';

    const getAdminRealmsRealmRolesByIdRoleIdCompositesClientsClientUuidResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesByIdRoleIdCompositesClientsClientUuid(realm,
    roleId,
    clientUuid,);

    /**
     * Get realm-level roles that are in the role&#x27;s composite
     */
    realm = 'see';
roleId = 'around';

    const getAdminRealmsRealmRolesByIdRoleIdCompositesRealmResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesByIdRoleIdCompositesRealm(realm,
    roleId,);

    /**
     * Return object stating whether role Authorization permissions have been initialized or not and a reference
     */
    realm = 'mealy';
roleId = 'brochure';

    const getAdminRealmsRealmRolesByIdRoleIdManagementPermissionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesByIdRoleIdManagementPermissions(realm,
    roleId,);

    /**
     * Return object stating whether role Authorization permissions have been initialized or not and a reference
     */
    realm = 'tattered';
roleId = 'qua';
managementPermissionReference = {
enabled: true,
resource: 'dark',
scopePermissions: {

},

};

    const putAdminRealmsRealmRolesByIdRoleIdManagementPermissionsResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmRolesByIdRoleIdManagementPermissions(realm,
    roleId,
    managementPermissionReference,);

    /**
     * Get a role by name
     */
    realm = 'blissfully';
roleName = 'embody';

    const getAdminRealmsRealmRolesRoleNameResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesRoleName(realm,
    roleName,);

    /**
     * Update a role by name
     */
    realm = 'gape';
roleName = 'worthwhile';
roleRepresentation = {
id: 'ah',
name: 'now',
description: 'bandwidth',
scopeParamRequired: true,
composite: true,
composites: {
realm: [],
client: {

},
application: {

},

},
clientRole: true,
containerId: 'gum',
attributes: {

},

};

    const putAdminRealmsRealmRolesRoleNameResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmRolesRoleName(realm,
    roleName,
    roleRepresentation,);

    /**
     * Delete a role by name
     */
    realm = 'exalted';
roleName = 'deliberately';

    const deleteAdminRealmsRealmRolesRoleNameResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmRolesRoleName(realm,
    roleName,);

    /**
     * Get composites of the role
     */
    realm = 'peppery';
roleName = 'ride';

    const getAdminRealmsRealmRolesRoleNameCompositesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesRoleNameComposites(realm,
    roleName,);

    /**
     * Add a composite to the role
     */
    realm = 'mean';
roleName = 'boo';
roleRepresentation = [];

    const postAdminRealmsRealmRolesRoleNameCompositesResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmRolesRoleNameComposites(realm,
    roleName,
    roleRepresentation,);

    /**
     * Remove roles from the role&#x27;s composite
     */
    realm = 'likely';
roleName = 'until';
roleRepresentation = [];

    const deleteAdminRealmsRealmRolesRoleNameCompositesResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmRolesRoleNameComposites(realm,
    roleName,
    roleRepresentation,);

    /**
     * Get client-level roles for the client that are in the role&#x27;s composite
     */
    realm = 'unfortunate';
roleName = 'kiddingly';
targetClientUuid = 'now';

    const getAdminRealmsRealmRolesRoleNameCompositesClientsTargetClientUuidResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesRoleNameCompositesClientsTargetClientUuid(realm,
    roleName,
    targetClientUuid,);

    /**
     * Get realm-level roles of the role&#x27;s composite
     */
    realm = 'frightfully';
roleName = 'old';

    const getAdminRealmsRealmRolesRoleNameCompositesRealmResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesRoleNameCompositesRealm(realm,
    roleName,);

    /**
     * Returns a stream of groups that have the specified role name
     */
    realm = 'celebrated';
roleName = 'phew';

    const getAdminRealmsRealmRolesRoleNameGroupsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesRoleNameGroups(realm,
    roleName,);

    /**
     * Return object stating whether role Authorization permissions have been initialized or not and a reference
     */
    realm = 'confirm';
roleName = 'unto';

    const getAdminRealmsRealmRolesRoleNameManagementPermissionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesRoleNameManagementPermissions(realm,
    roleName,);

    /**
     * Return object stating whether role Authorization permissions have been initialized or not and a reference
     */
    realm = 'monasticism';
roleName = 'ah';
managementPermissionReference = {
enabled: true,
resource: 'duh',
scopePermissions: {

},

};

    const putAdminRealmsRealmRolesRoleNameManagementPermissionsResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmRolesRoleNameManagementPermissions(realm,
    roleName,
    managementPermissionReference,);

    /**
     * Returns a stream of users that have the specified role name.
     */
    realm = 'ambitious';
roleName = 'sharply';

    const getAdminRealmsRealmRolesRoleNameUsersResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesRoleNameUsers(realm,
    roleName,);

    /**
     * Remove a specific user session.
     */
    realm = 'reboot';
session = 'kit';

    const deleteAdminRealmsRealmSessionsSessionResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmSessionsSession(realm,
    session,);

    /**
     * Test SMTP connection with current logged in user
     */
    postAdminRealmsRealmTestSMTPConnectionBody = {

};

    const postAdminRealmsRealmTestSMTPConnectionResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmTestSMTPConnection(realm,
    postAdminRealmsRealmTestSMTPConnectionBody,);

    /**
     * Get users Returns a stream of users, filtered according to query parameters.
     */
    realm = true;

    const getAdminRealmsRealmUsersResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsers(realm,);

    /**
     * Create a new user Username must be unique.
     */
    userRepresentation = {
id: 'formation',
username: 'now',
firstName: 'shyly',
lastName: 'rudely',
email: 'inquisitively',
emailVerified: false,
attributes: {

},
userProfileMetadata: {
attributes: [],
groups: [],

},
enabled: false,
self: 'barge',
origin: 'cone',
createdTimestamp: 428776324006080,
totp: false,
federationLink: 'trek',
serviceAccountClientId: 'not',
credentials: [],
disableableCredentialTypes: [],
requiredActions: [],
federatedIdentities: [],
realmRoles: [],
clientRoles: {

},
clientConsents: [],
notBefore: 2343038518611626,
verifiableCredentials: [],
issuedVerifiableCredentials: [],
applicationRoles: {

},
socialLinks: [],
groups: [],
access: {

},

};

    const postAdminRealmsRealmUsersResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmUsers(realm,
    userRepresentation,);

    /**
     * 
     */
    
    const getAdminRealmsRealmUsersManagementPermissionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersManagementPermissions(realm,);

    /**
     * 
     */
    managementPermissionReference = {
enabled: true,
resource: 'gosh',
scopePermissions: {

},

};

    const putAdminRealmsRealmUsersManagementPermissionsResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmUsersManagementPermissions(realm,
    managementPermissionReference,);

    /**
     * Returns the number of users that match the given criteria.
     */
    realm = 'reckon';

    const getAdminRealmsRealmUsersCountResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersCount(realm,);

    /**
     * 
     */
    
    const getAdminRealmsRealmUsersProfileResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersProfile(realm,);

    /**
     * 
     */
    uPConfig = {
attributes: [],
groups: [],
unmanagedAttributePolicy: 'ENABLED',

};

    const putAdminRealmsRealmUsersProfileResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmUsersProfile(realm,
    uPConfig,);

    /**
     * 
     */
    
    const getAdminRealmsRealmUsersProfileMetadataResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersProfileMetadata(realm,);

    /**
     * Get representation of the user
     */
    
    const getAdminRealmsRealmUsersUserIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersUserId(realm,
    userId,);

    /**
     * Update the user
     */
    userRepresentation = {
id: 'limply',
username: 'before',
firstName: 'pleasant',
lastName: 'chunter',
email: 'um',
emailVerified: true,
attributes: {

},
userProfileMetadata: {
attributes: [],
groups: [],

},
enabled: false,
self: 'whisper',
origin: 'likewise',
createdTimestamp: 337258004082782,
totp: true,
federationLink: 'canter',
serviceAccountClientId: 'meh',
credentials: [],
disableableCredentialTypes: [],
requiredActions: [],
federatedIdentities: [],
realmRoles: [],
clientRoles: {

},
clientConsents: [],
notBefore: 1191587931628752,
verifiableCredentials: [],
issuedVerifiableCredentials: [],
applicationRoles: {

},
socialLinks: [],
groups: [],
access: {

},

};

    const putAdminRealmsRealmUsersUserIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmUsersUserId(realm,
    userId,
    userRepresentation,);

    /**
     * Delete the user
     */
    
    const deleteAdminRealmsRealmUsersUserIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmUsersUserId(realm,
    userId,);

    /**
     * Return credential types, which are provided by the user storage where user is stored.
     */
    
    const getAdminRealmsRealmUsersUserIdConfiguredUserStorageCredentialTypesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersUserIdConfiguredUserStorageCredentialTypes(realm,
    userId,);

    /**
     * Get consents granted by the user
     */
    
    const getAdminRealmsRealmUsersUserIdConsentsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersUserIdConsents(realm,
    userId,);

    /**
     * Revoke consent and offline tokens for particular client from user
     */
    realm = 'seldom';
userId = 'uneven';
client = 'inferior';

    const deleteAdminRealmsRealmUsersUserIdConsentsClientResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmUsersUserIdConsentsClient(realm,
    userId,
    client,);

    /**
     * 
     */
    
    const getAdminRealmsRealmUsersUserIdCredentialsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersUserIdCredentials(realm,
    userId,);

    /**
     * Remove a credential for a user
     */
    realm = 'distinct';
userId = 'eek';
credentialId = 'because';

    const deleteAdminRealmsRealmUsersUserIdCredentialsCredentialIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmUsersUserIdCredentialsCredentialId(realm,
    userId,
    credentialId,);

    /**
     * Move a credential to a position behind another credential
     */
    realm = 'massage';
userId = 'insolence';
credentialId = 'vol';
newPreviousCredentialId = 'old';

    const postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveAfterNewPreviousCredentialIdResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveAfterNewPreviousCredentialId(realm,
    userId,
    credentialId,
    newPreviousCredentialId,);

    /**
     * Move a credential to a first position in the credentials list of the user
     */
    realm = 'characterization';
userId = 'detective';
credentialId = 'consequently';

    const postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveToFirstResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveToFirst(realm,
    userId,
    credentialId,);

    /**
     * Update a credential label for a user
     */
    realm = 'carpool';
userId = 'ha';
credentialId = 'usually';
putAdminRealmsRealmUsersUserIdCredentialsCredentialIdUserLabelBody = 'softly';

    const putAdminRealmsRealmUsersUserIdCredentialsCredentialIdUserLabelResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmUsersUserIdCredentialsCredentialIdUserLabel(realm,
    userId,
    credentialId,
    putAdminRealmsRealmUsersUserIdCredentialsCredentialIdUserLabelBody,);

    /**
     * Disable all credentials for a user of a specific type
     */
    putAdminRealmsRealmUsersUserIdDisableCredentialTypesBody = [];

    const putAdminRealmsRealmUsersUserIdDisableCredentialTypesResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmUsersUserIdDisableCredentialTypes(realm,
    userId,
    putAdminRealmsRealmUsersUserIdDisableCredentialTypesBody,);

    /**
     * Send an email to the user with a link they can click to execute particular actions.
     */
    realm = 'throbbing';
userId = 'without';
putAdminRealmsRealmUsersUserIdExecuteActionsEmailBody = [];

    const putAdminRealmsRealmUsersUserIdExecuteActionsEmailResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmUsersUserIdExecuteActionsEmail(realm,
    userId,
    putAdminRealmsRealmUsersUserIdExecuteActionsEmailBody,);

    /**
     * Get social logins associated with the user
     */
    
    const getAdminRealmsRealmUsersUserIdFederatedIdentityResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersUserIdFederatedIdentity(realm,
    userId,);

    /**
     * Add a social login provider to the user
     */
    realm = 'of';
userId = 'reapply';
provider = 'why';
federatedIdentityRepresentation = {
identityProvider: 'yum',
userId: 'giggle',
userName: 'impressive',

};

    const postAdminRealmsRealmUsersUserIdFederatedIdentityProviderResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmUsersUserIdFederatedIdentityProvider(realm,
    userId,
    provider,
    federatedIdentityRepresentation,);

    /**
     * Remove a social login provider from user
     */
    realm = 'embalm';
userId = 'when';
provider = 'generously';

    const deleteAdminRealmsRealmUsersUserIdFederatedIdentityProviderResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmUsersUserIdFederatedIdentityProvider(realm,
    userId,
    provider,);

    /**
     * 
     */
    userId = true;

    const getAdminRealmsRealmUsersUserIdGroupsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersUserIdGroups(realm,
    userId,);

    /**
     * 
     */
    realm = 'so';
userId = 'neaten';

    const getAdminRealmsRealmUsersUserIdGroupsCountResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersUserIdGroupsCount(realm,
    userId,);

    /**
     * 
     */
    realm = 'flame';
userId = 'duh';
groupId = 'failing';

    const putAdminRealmsRealmUsersUserIdGroupsGroupIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmUsersUserIdGroupsGroupId(realm,
    userId,
    groupId,);

    /**
     * 
     */
    realm = 'meh';
userId = 'cow';
groupId = 'ick';

    const deleteAdminRealmsRealmUsersUserIdGroupsGroupIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmUsersUserIdGroupsGroupId(realm,
    userId,
    groupId,);

    /**
     * Impersonate the user
     */
    
    const postAdminRealmsRealmUsersUserIdImpersonationResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmUsersUserIdImpersonation(realm,
    userId,);

    /**
     * Remove all user sessions associated with the user Also send notification to all clients that have an admin URL to invalidate the sessions for the particular user.
     */
    
    const postAdminRealmsRealmUsersUserIdLogoutResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmUsersUserIdLogout(realm,
    userId,);

    /**
     * Get offline sessions associated with the user and client
     */
    realm = 'incidentally';
userId = 'pry';
clientUuid = 'unless';

    const getAdminRealmsRealmUsersUserIdOfflineSessionsClientUuidResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersUserIdOfflineSessionsClientUuid(realm,
    userId,
    clientUuid,);

    /**
     * Set up a new password for the user.
     */
    credentialRepresentation = {
id: 'eek',
type: 'so',
userLabel: 'impassioned',
createdDate: 3805701919683464,
secretData: 'coil',
credentialData: 'interviewer',
priority: 6733779435842012,
value: 'lest',
temporary: false,
device: 'likewise',
hashedSaltedValue: 'aha',
salt: 'celebrate',
hashIterations: 3290406025076389,
counter: 636453794104173,
algorithm: 'because',
digits: 1704875971368349,
period: 7952471827479109,
config: {

},
federationLink: 'cop',

};

    const putAdminRealmsRealmUsersUserIdResetPasswordResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmUsersUserIdResetPassword(realm,
    userId,
    credentialRepresentation,);

    /**
     * Send an email to the user with a link they can click to reset their password.
     */
    realm = 'trouser';
userId = 'within';

    const putAdminRealmsRealmUsersUserIdResetPasswordEmailResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmUsersUserIdResetPasswordEmail(realm,
    userId,);

    /**
     * Get role mappings
     */
    
    const getAdminRealmsRealmUsersUserIdRoleMappingsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersUserIdRoleMappings(realm,
    userId,);

    /**
     * Get client-level role mappings for the user or group, and the app
     */
    
    const getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientId(realm,
    userId,
    clientId,);

    /**
     * Add client-level roles to the user or group role mapping
     */
    roleRepresentation = [];

    const postAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmUsersUserIdRoleMappingsClientsClientId(realm,
    userId,
    clientId,
    roleRepresentation,);

    /**
     * Delete client-level roles from user or group role mapping
     */
    roleRepresentation = [];

    const deleteAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmUsersUserIdRoleMappingsClientsClientId(realm,
    userId,
    clientId,
    roleRepresentation,);

    /**
     * Get available client-level roles that can be mapped to the user or group
     */
    
    const getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdAvailableResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdAvailable(realm,
    userId,
    clientId,);

    /**
     * Get effective client-level role mappings This recurses any composite roles
     */
    realm = true;
userId = true;
clientId = true;

    const getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdCompositeResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdComposite(realm,
    userId,
    clientId,);

    /**
     * Get realm-level role mappings
     */
    
    const getAdminRealmsRealmUsersUserIdRoleMappingsRealmResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersUserIdRoleMappingsRealm(realm,
    userId,);

    /**
     * Add realm-level role mappings to the user
     */
    roleRepresentation = [];

    const postAdminRealmsRealmUsersUserIdRoleMappingsRealmResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmUsersUserIdRoleMappingsRealm(realm,
    userId,
    roleRepresentation,);

    /**
     * Delete realm-level role mappings
     */
    roleRepresentation = [];

    const deleteAdminRealmsRealmUsersUserIdRoleMappingsRealmResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmUsersUserIdRoleMappingsRealm(realm,
    userId,
    roleRepresentation,);

    /**
     * Get realm-level roles that can be mapped
     */
    
    const getAdminRealmsRealmUsersUserIdRoleMappingsRealmAvailableResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersUserIdRoleMappingsRealmAvailable(realm,
    userId,);

    /**
     * Get effective realm-level role mappings This will recurse all composite roles to get the result.
     */
    userId = true;

    const getAdminRealmsRealmUsersUserIdRoleMappingsRealmCompositeResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersUserIdRoleMappingsRealmComposite(realm,
    userId,);

    /**
     * Send an email-verification email to the user An email contains a link the user can click to verify their email address.
     */
    realm = 'overconfidently';
userId = 'worth';

    const putAdminRealmsRealmUsersUserIdSendVerifyEmailResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmUsersUserIdSendVerifyEmail(realm,
    userId,);

    /**
     * Get sessions associated with the user
     */
    
    const getAdminRealmsRealmUsersUserIdSessionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersUserIdSessions(realm,
    userId,);

    /**
     * 
     */
    
    const getAdminRealmsRealmUsersUserIdUnmanagedAttributesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersUserIdUnmanagedAttributes(realm,
    userId,);

    /**
     * List workflows
     */
    realm = true;

    const getAdminRealmsRealmWorkflowsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmWorkflows(realm,);

    /**
     * Create workflow
     */
    workflowRepresentation = {
id: 'lonely',
name: 'colorfully',
enabled: true,
on: 'prestigious',
schedule: {
after: 'nearly',
batch-size: 6230058905099169,

},
concurrency: {
cancel-in-progress: 'sometimes',
restart-in-progress: 'instead',

},
if: 'repurpose',
steps: [],
state: {
errors: [],

},
with: {

},
cancelInProgress: 'upright',
restartInProgress: 'and',

};

    const postAdminRealmsRealmWorkflowsResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmWorkflows(realm,
    workflowRepresentation,);

    /**
     * Migrate scheduled resources from one step to another
     */
    realm = 'blight';

    const postAdminRealmsRealmWorkflowsMigrateResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmWorkflowsMigrate(realm,);

    /**
     * List scheduled workflows for resource
     */
    realm = 'shipper';
resourceId = 'upliftingly';

    const getAdminRealmsRealmWorkflowsScheduledResourceIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmWorkflowsScheduledResourceId(realm,
    resourceId,);

    /**
     * Get workflow
     */
    id = true;

    const getAdminRealmsRealmWorkflowsIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmWorkflowsId(realm,
    id,);

    /**
     * Update workflow
     */
    workflowRepresentation = {
id: 'oh',
name: 'meh',
enabled: false,
on: 'browse',
schedule: {
after: 'so',
batch-size: 5043374603589978,

},
concurrency: {
cancel-in-progress: 'teriyaki',
restart-in-progress: 'yet',

},
if: 'especially',
steps: [],
state: {
errors: [],

},
with: {

},
cancelInProgress: 'who',
restartInProgress: 'times',

};

    const putAdminRealmsRealmWorkflowsIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmWorkflowsId(realm,
    id,
    workflowRepresentation,);

    /**
     * Delete workflow
     */
    
    const deleteAdminRealmsRealmWorkflowsIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmWorkflowsId(realm,
    id,);

    /**
     * Activate workflow for resource
     */
    realm = 'transparency';
id = 'outrun';
type = 'gee';
resourceId = 'failing';

    const postAdminRealmsRealmWorkflowsIdActivateTypeResourceIdResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmWorkflowsIdActivateTypeResourceId(realm,
    id,
    type,
    resourceId,);

    /**
     * Deactivate workflow for resource
     */
    realm = 'what';
id = 'sonar';
type = 'well-off';
resourceId = 'warped';

    const postAdminRealmsRealmWorkflowsIdDeactivateTypeResourceIdResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmWorkflowsIdDeactivateTypeResourceId(realm,
    id,
    type,
    resourceId,);

}
