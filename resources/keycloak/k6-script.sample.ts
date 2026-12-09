
import { KeycloakAdminRESTAPIClient } from './keycloakAdminRESTAPI.ts';


const baseUrl = '<BASE_URL>';
const keycloakAdminRESTAPIClient = new KeycloakAdminRESTAPIClient({ baseUrl });



export default function () {
    let postAdminRealmsBody, realm, realmRepresentation, userId, authenticatorConfigRepresentation, providerId, id, authenticationExecutionRepresentation, executionId, authenticationFlowRepresentation, flowAlias, postAdminRealmsRealmAuthenticationFlowsFlowAliasCopyBody, authenticationExecutionInfoRepresentation, postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsExecutionBody, postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsFlowBody, postAdminRealmsRealmAuthenticationRegisterRequiredActionBody, alias, requiredActionProviderRepresentation, requiredActionConfigRepresentation, postAdminRealmsRealmClientDescriptionConverterBody, clientPoliciesRepresentation, clientProfilesRepresentation, clientScopeRepresentation, clientScopeId, protocolMapperRepresentation, protocol, client, roleRepresentation, clientTypesRepresentation, clientRepresentation, clientInitialAccessCreatePresentation, clientUuid, resourceServerRepresentation, postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionBody, policyEvaluationRequest, postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyBody, resourceRepresentation, resourceId, scopeRepresentation, scopeId, attr, keyStoreConfig, roleContainerId, managementPermissionReference, postAdminRealmsRealmClientsClientUuidNodesBody, node, roleName, componentRepresentation, groupId, realmEventsConfigRepresentation, path, groupRepresentation, clientId, postAdminRealmsRealmIdentityProviderImportConfigBody, identityProviderRepresentation, identityProviderMapperRepresentation, locale, postAdminRealmsRealmLocalizationLocaleBody, key, putAdminRealmsRealmLocalizationLocaleKeyBody, organizationRepresentation, memberId, orgId, postAdminRealmsRealmOrganizationsOrgIdIdentityProvidersBody, postAdminRealmsRealmOrganizationsOrgIdMembersBody, postAdminRealmsRealmOrganizationsOrgIdMembersInviteExistingUserBody, postAdminRealmsRealmOrganizationsOrgIdMembersInviteUserBody, postAdminRealmsRealmPartialImportBody, roleId, session, postAdminRealmsRealmTestSMTPConnectionBody, userRepresentation, uPConfig, credentialId, newPreviousCredentialId, putAdminRealmsRealmUsersUserIdCredentialsCredentialIdUserLabelBody, putAdminRealmsRealmUsersUserIdDisableCredentialTypesBody, putAdminRealmsRealmUsersUserIdExecuteActionsEmailBody, provider, credentialRepresentation;

    /**
     * Get accessible realms Returns a list of accessible realms. The list is filtered based on what realms the caller is allowed to view.
     */

    const getAdminRealmsResponseData = keycloakAdminRESTAPIClient.getAdminRealms();

    /**
     * Import a realm. Imports a realm from a full representation of that realm.
     */
    postAdminRealmsBody = new Blob(['oh']);

    const postAdminRealmsResponseData = keycloakAdminRESTAPIClient.postAdminRealms(postAdminRealmsBody,);

    /**
     * Get the top-level representation of the realm It will not include nested information like User and Client representations.
     */

    const getAdminRealmsRealmResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealm(realm,);

    /**
     * Update the top-level information of the realm Any user, roles or client information in the representation will be ignored.
     */
    realmRepresentation = {
        id: 'brilliant',
        realm: 'acidly',
        displayName: 'inside',
        displayNameHtml: 'wrongly',
        notBefore: 3167328987132306,
        defaultSignatureAlgorithm: 'contractor',
        revokeRefreshToken: false,
        refreshTokenMaxReuse: 5487432470330684,
        accessTokenLifespan: 202656728959402,
        accessTokenLifespanForImplicitFlow: 3428944056461862,
        ssoSessionIdleTimeout: 5734791955804607,
        ssoSessionMaxLifespan: 4414733851598269,
        ssoSessionIdleTimeoutRememberMe: 739461673070362,
        ssoSessionMaxLifespanRememberMe: 7262506034105082,
        offlineSessionIdleTimeout: 3634970894802640,
        offlineSessionMaxLifespanEnabled: false,
        offlineSessionMaxLifespan: 4601002785236620,
        clientSessionIdleTimeout: 8360594361413458,
        clientSessionMaxLifespan: 278296231821581,
        clientOfflineSessionIdleTimeout: 378424706708461,
        clientOfflineSessionMaxLifespan: 3993934506598949,
        accessCodeLifespan: 8709489339379057,
        accessCodeLifespanUserAction: 553866347967622,
        accessCodeLifespanLogin: 5502643955798962,
        actionTokenGeneratedByAdminLifespan: 8375041765132845,
        actionTokenGeneratedByUserLifespan: 6112820468137545,
        oauth2DeviceCodeLifespan: 8606980299957646,
        oauth2DevicePollingInterval: 3834816203126870,
        enabled: false,
        sslRequired: 'decide',
        passwordCredentialGrantAllowed: true,
        registrationAllowed: false,
        registrationEmailAsUsername: true,
        rememberMe: true,
        verifyEmail: true,
        loginWithEmailAllowed: false,
        duplicateEmailsAllowed: false,
        resetPasswordAllowed: true,
        editUsernameAllowed: true,
        userCacheEnabled: true,
        realmCacheEnabled: false,
        bruteForceProtected: false,
        permanentLockout: false,
        maxTemporaryLockouts: 2750872349000766,
        bruteForceStrategy: 'LINEAR',
        maxFailureWaitSeconds: 6252899004067705,
        minimumQuickLoginWaitSeconds: 5836098240972229,
        waitIncrementSeconds: 2415262536097473,
        quickLoginCheckMilliSeconds: 8044919036100660,
        maxDeltaTimeSeconds: 5224715292118956,
        failureFactor: 8392175521599284,
        privateKey: 'like',
        publicKey: 'upon',
        certificate: 'serenade',
        codeSecret: 'lest',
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
            id: 'than',
            name: 'what',
            description: 'cheerfully',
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
            containerId: 'parched',
            attributes: {

            },

        },
        adminPermissionsClient: {
            id: 'aha',
            clientId: 'summarise',
            name: 'meanwhile',
            description: 'morbidity',
            type: 'or',
            rootUrl: 'gadzooks',
            adminUrl: 'closely',
            baseUrl: 'quintessential',
            surrogateAuthRequired: false,
            enabled: false,
            alwaysDisplayInConsole: false,
            clientAuthenticatorType: 'impanel',
            secret: 'underneath',
            registrationAccessToken: 'seemingly',
            defaultRoles: [],
            redirectUris: [],
            webOrigins: [],
            notBefore: 6186387629857137,
            bearerOnly: true,
            consentRequired: false,
            standardFlowEnabled: false,
            implicitFlowEnabled: true,
            directAccessGrantsEnabled: false,
            serviceAccountsEnabled: true,
            authorizationServicesEnabled: false,
            directGrantsOnly: false,
            publicClient: true,
            frontchannelLogout: false,
            protocol: 'even',
            attributes: {

            },
            authenticationFlowBindingOverrides: {

            },
            fullScopeAllowed: false,
            nodeReRegistrationTimeout: 5545138082425560,
            registeredNodes: {

            },
            protocolMappers: [],
            clientTemplate: 'shakily',
            useTemplateConfig: false,
            useTemplateScope: true,
            useTemplateMappers: false,
            defaultClientScopes: [],
            optionalClientScopes: [],
            authorizationSettings: {
                id: 'yearningly',
                clientId: 'issue',
                name: 'consequently',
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
            origin: 'at',

        },
        defaultGroups: [],
        requiredCredentials: [],
        passwordPolicy: 'cool',
        otpPolicyType: 'excluding',
        otpPolicyAlgorithm: 'range',
        otpPolicyInitialCounter: 8557363184762059,
        otpPolicyDigits: 3158763636397706,
        otpPolicyLookAheadWindow: 3131126687319828,
        otpPolicyPeriod: 2652672388056564,
        otpPolicyCodeReusable: false,
        otpSupportedApplications: [],
        localizationTexts: {

        },
        webAuthnPolicyRpEntityName: 'indeed',
        webAuthnPolicySignatureAlgorithms: [],
        webAuthnPolicyRpId: 'forgo',
        webAuthnPolicyAttestationConveyancePreference: 'how',
        webAuthnPolicyAuthenticatorAttachment: 'oh',
        webAuthnPolicyRequireResidentKey: 'ha',
        webAuthnPolicyUserVerificationRequirement: 'wealthy',
        webAuthnPolicyCreateTimeout: 7366635305357663,
        webAuthnPolicyAvoidSameAuthenticatorRegister: false,
        webAuthnPolicyAcceptableAaguids: [],
        webAuthnPolicyExtraOrigins: [],
        webAuthnPolicyPasswordlessRpEntityName: 'without',
        webAuthnPolicyPasswordlessSignatureAlgorithms: [],
        webAuthnPolicyPasswordlessRpId: 'oof',
        webAuthnPolicyPasswordlessAttestationConveyancePreference: 'rival',
        webAuthnPolicyPasswordlessAuthenticatorAttachment: 'gladly',
        webAuthnPolicyPasswordlessRequireResidentKey: 'against',
        webAuthnPolicyPasswordlessUserVerificationRequirement: 'eek',
        webAuthnPolicyPasswordlessCreateTimeout: 3639265991779297,
        webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister: true,
        webAuthnPolicyPasswordlessAcceptableAaguids: [],
        webAuthnPolicyPasswordlessExtraOrigins: [],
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
        loginTheme: 'as',
        accountTheme: 'babushka',
        adminTheme: 'retrospectivity',
        emailTheme: 'fooey',
        eventsEnabled: true,
        eventsExpiration: 5189991971171105,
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
        defaultLocale: 'garrote',
        authenticationFlows: [],
        authenticatorConfig: [],
        requiredActions: [],
        browserFlow: 'orient',
        registrationFlow: 'horn',
        directGrantFlow: 'sway',
        resetCredentialsFlow: 'annually',
        clientAuthenticationFlow: 'traffic',
        dockerAuthenticationFlow: 'wrong',
        firstBrokerLoginFlow: 'eminent',
        attributes: {

        },
        keycloakVersion: 'nearly',
        userManagedAccessAllowed: true,
        organizationsEnabled: false,
        organizations: [],
        verifiableCredentialsEnabled: false,
        adminPermissionsEnabled: true,
        social: false,
        updateProfileOnInitialSocialLogin: true,
        socialProviders: {

        },
        applicationScopeMappings: {

        },
        applications: [],
        oauthClients: [],
        clientTemplates: [],
        oAuth2DeviceCodeLifespan: 1617522911117137,
        oAuth2DevicePollingInterval: 7829550789095577,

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
    realm = 'intermesh';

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
    realm = 'dispose';
    userId = 'bog';

    const getAdminRealmsRealmAttackDetectionBruteForceUsersUserIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAttackDetectionBruteForceUsersUserId(realm,
        userId,);

    /**
     * Clear any user login failures for the user This can release temporary disabled user
     */
    realm = 'bleakly';
    userId = 'fooey';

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
        id: 'ugh',
        alias: 'bah',
        config: {

        },

    };

    const postAdminRealmsRealmAuthenticationConfigResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmAuthenticationConfig(realm,
        authenticatorConfigRepresentation,);

    /**
     * Get authenticator provider&#x27;s configuration description
     */
    realm = 'smarten';
    providerId = 'gah';

    const getAdminRealmsRealmAuthenticationConfigDescriptionProviderIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationConfigDescriptionProviderId(realm,
        providerId,);

    /**
     * Get authenticator configuration
     */
    realm = 'likewise';
    id = 'sociable';

    const getAdminRealmsRealmAuthenticationConfigIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationConfigId(realm,
        id,);

    /**
     * Update authenticator configuration
     */
    realm = 'fit';
    id = 'frilly';
    authenticatorConfigRepresentation = {
        id: 'indeed',
        alias: 'joy',
        config: {

        },

    };

    const putAdminRealmsRealmAuthenticationConfigIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmAuthenticationConfigId(realm,
        id,
        authenticatorConfigRepresentation,);

    /**
     * Delete authenticator configuration
     */
    realm = 'exactly';
    id = 'minus';

    const deleteAdminRealmsRealmAuthenticationConfigIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmAuthenticationConfigId(realm,
        id,);

    /**
     * Add new authentication execution
     */
    authenticationExecutionRepresentation = {
        authenticatorConfig: 'even',
        authenticator: 'wheel',
        authenticatorFlow: false,
        requirement: 'forgather',
        priority: 8321481857481248,
        autheticatorFlow: true,
        id: 'drat',
        flowId: 'whoa',
        parentFlow: 'grandpa',

    };

    const postAdminRealmsRealmAuthenticationExecutionsResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmAuthenticationExecutions(realm,
        authenticationExecutionRepresentation,);

    /**
     * Get Single Execution
     */
    realm = 'delete';
    executionId = 'conservation';

    const getAdminRealmsRealmAuthenticationExecutionsExecutionIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationExecutionsExecutionId(realm,
        executionId,);

    /**
     * Delete execution
     */
    realm = 'pro';
    executionId = 'and';

    const deleteAdminRealmsRealmAuthenticationExecutionsExecutionIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmAuthenticationExecutionsExecutionId(realm,
        executionId,);

    /**
     * Update execution with new configuration
     */
    realm = 'dispense';
    executionId = 'ocelot';
    authenticatorConfigRepresentation = {
        id: 'energetically',
        alias: 'while',
        config: {

        },

    };

    const postAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmAuthenticationExecutionsExecutionIdConfig(realm,
        executionId,
        authenticatorConfigRepresentation,);

    /**
     * Get execution&#x27;s configuration
     */
    realm = 'around';
    executionId = 'if';
    id = 'greatly';

    const getAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigId(realm,
        executionId,
        id,);

    /**
     * Lower execution&#x27;s priority
     */
    realm = 'adventurously';
    executionId = 'upliftingly';

    const postAdminRealmsRealmAuthenticationExecutionsExecutionIdLowerPriorityResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmAuthenticationExecutionsExecutionIdLowerPriority(realm,
        executionId,);

    /**
     * Raise execution&#x27;s priority
     */
    realm = 'rekindle';
    executionId = 'casket';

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
        id: 'infatuated',
        alias: 'upliftingly',
        description: 'fine',
        providerId: 'enrich',
        topLevel: true,
        builtIn: false,
        authenticationExecutions: [],

    };

    const postAdminRealmsRealmAuthenticationFlowsResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmAuthenticationFlows(realm,
        authenticationFlowRepresentation,);

    /**
     * Copy existing authentication flow under a new name The new name is given as &#x27;newName&#x27; attribute of the passed JSON object
     */
    realm = 'uselessly';
    flowAlias = 'co-producer';
    postAdminRealmsRealmAuthenticationFlowsFlowAliasCopyBody = {

    };

    const postAdminRealmsRealmAuthenticationFlowsFlowAliasCopyResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmAuthenticationFlowsFlowAliasCopy(realm,
        flowAlias,
        postAdminRealmsRealmAuthenticationFlowsFlowAliasCopyBody,);

    /**
     * Get authentication executions for a flow
     */
    realm = 'following';
    flowAlias = 'outnumber';

    const getAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationFlowsFlowAliasExecutions(realm,
        flowAlias,);

    /**
     * Update authentication executions of a Flow
     */
    realm = 'yippee';
    flowAlias = 'lively';
    authenticationExecutionInfoRepresentation = {
        id: 'mid',
        requirement: 'colorfully',
        displayName: 'mmm',
        alias: 'free',
        description: 'behind',
        requirementChoices: [],
        configurable: false,
        authenticationFlow: false,
        providerId: 'save',
        authenticationConfig: 'overproduce',
        flowId: 'aha',
        level: 6443196010305057,
        index: 3602944094367798,
        priority: 3578914106639587,

    };

    const putAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmAuthenticationFlowsFlowAliasExecutions(realm,
        flowAlias,
        authenticationExecutionInfoRepresentation,);

    /**
     * Add new authentication execution to a flow
     */
    realm = 'and';
    flowAlias = 'blah';
    postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsExecutionBody = {

    };

    const postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsExecutionResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsExecution(realm,
        flowAlias,
        postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsExecutionBody,);

    /**
     * Add new flow with new execution to existing flow
     */
    realm = 'astonishing';
    flowAlias = 'jell';
    postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsFlowBody = {

    };

    const postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsFlowResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsFlow(realm,
        flowAlias,
        postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsFlowBody,);

    /**
     * Get authentication flow for id
     */
    realm = 'provided';
    id = 'towards';

    const getAdminRealmsRealmAuthenticationFlowsIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationFlowsId(realm,
        id,);

    /**
     * Update an authentication flow
     */
    realm = 'sore';
    id = 'somber';
    authenticationFlowRepresentation = {
        id: 'upon',
        alias: 'boastfully',
        description: 'wherever',
        providerId: 'but',
        topLevel: true,
        builtIn: true,
        authenticationExecutions: [],

    };

    const putAdminRealmsRealmAuthenticationFlowsIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmAuthenticationFlowsId(realm,
        id,
        authenticationFlowRepresentation,);

    /**
     * Delete an authentication flow
     */
    realm = 'remand';
    id = 'institute';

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
    realm = 'gloom';
    alias = 'evenly';

    const getAdminRealmsRealmAuthenticationRequiredActionsAliasResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationRequiredActionsAlias(realm,
        alias,);

    /**
     * Update required action
     */
    realm = 'cease';
    alias = 'stratify';
    requiredActionProviderRepresentation = {
        alias: 'wildly',
        name: 'oof',
        providerId: 'reconstitute',
        enabled: false,
        defaultAction: true,
        priority: 2524890325847802,
        config: {

        },

    };

    const putAdminRealmsRealmAuthenticationRequiredActionsAliasResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmAuthenticationRequiredActionsAlias(realm,
        alias,
        requiredActionProviderRepresentation,);

    /**
     * Delete required action
     */
    realm = 'near';
    alias = 'bleakly';

    const deleteAdminRealmsRealmAuthenticationRequiredActionsAliasResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmAuthenticationRequiredActionsAlias(realm,
        alias,);

    /**
     * Get RequiredAction configuration
     */
    realm = 'card';
    alias = 'babyish';

    const getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationRequiredActionsAliasConfig(realm,
        alias,);

    /**
     * Update RequiredAction configuration
     */
    realm = 'psst';
    alias = 'lend';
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
    realm = 'coordinated';
    alias = 'although';

    const deleteAdminRealmsRealmAuthenticationRequiredActionsAliasConfigResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmAuthenticationRequiredActionsAliasConfig(realm,
        alias,);

    /**
     * Get RequiredAction provider configuration description
     */
    realm = 'solemnly';
    alias = 'coagulate';

    const getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigDescriptionResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigDescription(realm,
        alias,);

    /**
     * Lower required action&#x27;s priority
     */
    realm = 'zowie';
    alias = 'train';

    const postAdminRealmsRealmAuthenticationRequiredActionsAliasLowerPriorityResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmAuthenticationRequiredActionsAliasLowerPriority(realm,
        alias,);

    /**
     * Raise required action&#x27;s priority
     */
    realm = 'scrutinise';
    alias = 'per';

    const postAdminRealmsRealmAuthenticationRequiredActionsAliasRaisePriorityResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmAuthenticationRequiredActionsAliasRaisePriority(realm,
        alias,);

    /**
     * Get unregistered required actions Returns a stream of unregistered required actions.
     */

    const getAdminRealmsRealmAuthenticationUnregisteredRequiredActionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmAuthenticationUnregisteredRequiredActions(realm,);

    /**
     * Base path for importing clients under this realm.
     */
    postAdminRealmsRealmClientDescriptionConverterBody = 'to';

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
        id: 'ack',
        name: 'outstanding',
        description: 'duffel',
        protocol: 'tuber',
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
        id: 'graffiti',
        name: 'than',
        description: 'yowza',
        protocol: 'lightly',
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
        id: 'ashamed',
        name: 'aha',
        protocol: 'immaculate',
        protocolMapper: 'zowie',
        consentRequired: true,
        consentText: 'warlike',
        config: {

        },

    };

    const postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModels(realm,
        clientScopeId,
        protocolMapperRepresentation,);

    /**
     * Get mapper by id
     */
    realm = 'after';
    clientScopeId = 'leap';
    id = 'uselessly';

    const getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId(realm,
        clientScopeId,
        id,);

    /**
     * Update the mapper
     */
    realm = 'ick';
    clientScopeId = 'abaft';
    id = 'soupy';
    protocolMapperRepresentation = {
        id: 'amid',
        name: 'absent',
        protocol: 'championship',
        protocolMapper: 'finding',
        consentRequired: true,
        consentText: 'geez',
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
    realm = 'harp';
    clientScopeId = 'unto';
    id = 'fathom';

    const deleteAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId(realm,
        clientScopeId,
        id,);

    /**
     * Get mappers by name for a specific protocol
     */
    realm = 'gah';
    clientScopeId = 'calmly';
    protocol = 'scrape';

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
    clientScopeId = true;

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
        id: 'oof',
        name: 'secret',
        description: 'fuel',
        protocol: 'minor',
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
        id: 'inasmuch',
        name: 'bleakly',
        description: 'why',
        protocol: 'quarrelsomely',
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
        id: 'colonialism',
        name: 'webbed',
        protocol: 'lest',
        protocolMapper: 'nor',
        consentRequired: false,
        consentText: 'indeed',
        config: {

        },

    };

    const postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModels(realm,
        clientScopeId,
        protocolMapperRepresentation,);

    /**
     * Get mapper by id
     */
    realm = 'contrast';
    clientScopeId = 'boss';
    id = 'tune-up';

    const getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId(realm,
        clientScopeId,
        id,);

    /**
     * Update the mapper
     */
    realm = 'address';
    clientScopeId = 'considering';
    id = 'because';
    protocolMapperRepresentation = {
        id: 'exactly',
        name: 'mothball',
        protocol: 'bad',
        protocolMapper: 'always',
        consentRequired: false,
        consentText: 'reservation',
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
    realm = 'aboard';
    clientScopeId = 'moralise';
    id = 'usefully';

    const deleteAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId(realm,
        clientScopeId,
        id,);

    /**
     * Get mappers by name for a specific protocol
     */
    realm = 'outside';
    clientScopeId = 'sneak';
    protocol = 'summary';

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
    realm = true;
    clientScopeId = true;
    client = true;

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
        client- types: [],
            global - client - types: [],

};

const putAdminRealmsRealmClientTypesResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmClientTypes(realm,
    clientTypesRepresentation,);

/**
 * Get clients belonging to the realm.
 */
realm = 'anti';

const getAdminRealmsRealmClientsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClients(realm,);

/**
 * Create a new client Client’s client_id must be unique!
 */
clientRepresentation = {
    id: 'cluttered',
    clientId: 'through',
    name: 'jogging',
    description: 'knotty',
    type: 'leap',
    rootUrl: 'scuttle',
    adminUrl: 'jaggedly',
    baseUrl: 'though',
    surrogateAuthRequired: true,
    enabled: true,
    alwaysDisplayInConsole: false,
    clientAuthenticatorType: 'masticate',
    secret: 'oh',
    registrationAccessToken: 'upon',
    defaultRoles: [],
    redirectUris: [],
    webOrigins: [],
    notBefore: 4723906504560803,
    bearerOnly: true,
    consentRequired: true,
    standardFlowEnabled: true,
    implicitFlowEnabled: false,
    directAccessGrantsEnabled: true,
    serviceAccountsEnabled: true,
    authorizationServicesEnabled: true,
    directGrantsOnly: false,
    publicClient: true,
    frontchannelLogout: false,
    protocol: 'status',
    attributes: {

    },
    authenticationFlowBindingOverrides: {

    },
    fullScopeAllowed: true,
    nodeReRegistrationTimeout: 1759072768399898,
    registeredNodes: {

    },
    protocolMappers: [],
    clientTemplate: 'thick',
    useTemplateConfig: false,
    useTemplateScope: true,
    useTemplateMappers: false,
    defaultClientScopes: [],
    optionalClientScopes: [],
    authorizationSettings: {
        id: 'outsource',
        clientId: 'hmph',
        name: 'gentle',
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
    origin: 'provided',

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
    expiration: 4187416954281479,
    count: 5709635016798723,

};

const postAdminRealmsRealmClientsInitialAccessResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsInitialAccess(realm,
    clientInitialAccessCreatePresentation,);

/**
 * 
 */
realm = 'essay';
id = 'basic';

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
    id: 'phew',
    clientId: 'geez',
    name: 'abaft',
    description: 'worthy',
    type: 'pear',
    rootUrl: 'gah',
    adminUrl: 'even',
    baseUrl: 'narrowcast',
    surrogateAuthRequired: true,
    enabled: true,
    alwaysDisplayInConsole: false,
    clientAuthenticatorType: 'vary',
    secret: 'short-term',
    registrationAccessToken: 'massive',
    defaultRoles: [],
    redirectUris: [],
    webOrigins: [],
    notBefore: 6034409056793890,
    bearerOnly: true,
    consentRequired: false,
    standardFlowEnabled: true,
    implicitFlowEnabled: false,
    directAccessGrantsEnabled: false,
    serviceAccountsEnabled: true,
    authorizationServicesEnabled: false,
    directGrantsOnly: true,
    publicClient: false,
    frontchannelLogout: true,
    protocol: 'override',
    attributes: {

    },
    authenticationFlowBindingOverrides: {

    },
    fullScopeAllowed: true,
    nodeReRegistrationTimeout: 5034960175038018,
    registeredNodes: {

    },
    protocolMappers: [],
    clientTemplate: 'consequently',
    useTemplateConfig: false,
    useTemplateScope: false,
    useTemplateMappers: false,
    defaultClientScopes: [],
    optionalClientScopes: [],
    authorizationSettings: {
        id: 'whoa',
        clientId: 'considering',
        name: 'yippee',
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
    origin: 'after',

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
    id: 'given',
    clientId: 'strong',
    name: 'pfft',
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
    id: 'angle',
    clientId: 'clavicle',
    name: 'heartbeat',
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

const postAdminRealmsRealmClientsClientUuidAuthzResourceServerImportResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidAuthzResourceServerImport(realm,
    clientUuid,
    resourceServerRepresentation,);

/**
 * 
 */
realm = 'vacantly';
clientUuid = 'oddly';

const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermission(realm,
    clientUuid,);

/**
 * 
 */
postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionBody = 'until';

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
    resourceType: 'swat',
    clientId: 'ham',
    userId: 'now',
    roleIds: [],
    entitlements: true,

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
realm = 'interestingly';
clientUuid = 'shimmering';

const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionSearchResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionSearch(realm,
    clientUuid,);

/**
 * 
 */
realm = 'happy-go-lucky';
clientUuid = 'trust';

const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicy(realm,
    clientUuid,);

/**
 * 
 */
postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyBody = 'if';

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
    resourceType: 'why',
    clientId: 'incidentally',
    userId: 'warmly',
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
realm = 'huzzah';
clientUuid = 'hollow';

const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicySearchResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicySearch(realm,
    clientUuid,);

/**
 * 
 */
realm = 'poorly';
clientUuid = 'crocodile';

const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerResource(realm,
    clientUuid,);

/**
 * 
 */
resourceRepresentation = {
    _id: 'kindly',
    name: 'even',
    uris: [],
    type: 'delight',
    scopes: [],
    icon_uri: 'given',
    owner: {

    },
    ownerManagedAccess: true,
    displayName: 'rebuff',
    attributes: {

    },
    uri: 'unless',
    scopesUma: [],

};

const postAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidAuthzResourceServerResource(realm,
    clientUuid,
    resourceRepresentation,);

/**
 * 
 */
realm = 'next';
clientUuid = 'graduate';

const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceSearchResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceSearch(realm,
    clientUuid,);

/**
 * 
 */
realm = 'march';
clientUuid = 'horst';
resourceId = 'sternly';

const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId(realm,
    clientUuid,
    resourceId,);

/**
 * 
 */
realm = 'mockingly';
clientUuid = 'and';
resourceId = 'yawningly';
resourceRepresentation = {
    _id: 'clear-cut',
    name: 'bind',
    uris: [],
    type: 'though',
    scopes: [],
    icon_uri: 'finally',
    owner: {

    },
    ownerManagedAccess: true,
    displayName: 'almost',
    attributes: {

    },
    uri: 'smarten',
    scopesUma: [],

};

const putAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId(realm,
    clientUuid,
    resourceId,
    resourceRepresentation,);

/**
 * 
 */
realm = 'contravene';
clientUuid = 'up';
resourceId = 'poppy';

const deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId(realm,
    clientUuid,
    resourceId,);

/**
 * 
 */
realm = 'lay';
clientUuid = 'cauliflower';
resourceId = 'pleasure';

const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdAttributesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdAttributes(realm,
    clientUuid,
    resourceId,);

/**
 * 
 */
realm = 'busily';
clientUuid = 'noted';
resourceId = 'whereas';

const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdPermissionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdPermissions(realm,
    clientUuid,
    resourceId,);

/**
 * 
 */
realm = 'noisily';
clientUuid = 'alongside';
resourceId = 'cutover';

const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdScopesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdScopes(realm,
    clientUuid,
    resourceId,);

/**
 * 
 */
realm = 2264479368255229;
clientUuid = 6934782756939917;

const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerScope(realm,
    clientUuid,);

/**
 * 
 */
scopeRepresentation = {
    id: 'on',
    name: 'ah',
    iconUri: 'exaggerate',
    policies: [],
    resources: [],
    displayName: 'impure',

};

const postAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidAuthzResourceServerScope(realm,
    clientUuid,
    scopeRepresentation,);

/**
 * 
 */
realm = 'pigsty';
clientUuid = 'ill-fated';

const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeSearchResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeSearch(realm,
    clientUuid,);

/**
 * 
 */
realm = 'superior';
clientUuid = 'uneven';
scopeId = 'duh';

const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId(realm,
    clientUuid,
    scopeId,);

/**
 * 
 */
realm = 'furthermore';
clientUuid = 'embarrassment';
scopeId = 'pish';
scopeRepresentation = {
    id: 'haircut',
    name: 'yahoo',
    iconUri: 'ack',
    policies: [],
    resources: [],
    displayName: 'neglect',

};

const putAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId(realm,
    clientUuid,
    scopeId,
    scopeRepresentation,);

/**
 * 
 */
realm = 'ameliorate';
clientUuid = 'robust';
scopeId = 'kettledrum';

const deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId(realm,
    clientUuid,
    scopeId,);

/**
 * 
 */
realm = 'shark';
clientUuid = 'brook';
scopeId = 'that';

const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdPermissionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdPermissions(realm,
    clientUuid,
    scopeId,);

/**
 * 
 */
realm = 'inwardly';
clientUuid = 'woot';
scopeId = 'mad';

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
    storePassword: 'alert',
    keyPassword: 'even',
    keyAlias: 'verve',
    realmAlias: 'frenetically',
    format: 'although',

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
    storePassword: 'and',
    keyPassword: 'wherever',
    keyAlias: 'obligation',
    realmAlias: 'as',
    format: 'vengeful',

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
realm = 'bracelet';
clientUuid = 'whether';
clientScopeId = 'yowza';

const putAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeId(realm,
    clientUuid,
    clientScopeId,);

/**
 * 
 */
realm = 'pulverize';
clientUuid = 'almost';
clientScopeId = 'truthfully';

const deleteAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeId(realm,
    clientUuid,
    clientScopeId,);

/**
 * Create JSON with payload of example access token
 */
realm = 'concerned';
clientUuid = 'phew';

const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleAccessTokenResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleAccessToken(realm,
    clientUuid,);

/**
 * Create JSON with payload of example id token
 */
realm = 'serialize';
clientUuid = 'after';

const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleIdTokenResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleIdToken(realm,
    clientUuid,);

/**
 * Create JSON with payload of example user info
 */
realm = 'about';
clientUuid = 'pro';

const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleUserinfoResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleUserinfo(realm,
    clientUuid,);

/**
 * Return list of all protocol mappers, which will be used when generating tokens issued for particular client.
 */
realm = 'between';
clientUuid = 'compromise';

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
realm = 'aw';
clientUuid = 'acidly';
providerId = 'the';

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
    resource: 'even',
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
realm = 'why';
clientUuid = 'reprimand';
node = 'ah';

const deleteAdminRealmsRealmClientsClientUuidNodesNodeResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientsClientUuidNodesNode(realm,
    clientUuid,
    node,);

/**
 * Get application offline session count Returns a number of offline user sessions associated with this client { &quot;count&quot;: number }
 */

const getAdminRealmsRealmClientsClientUuidOfflineSessionCountResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidOfflineSessionCount(realm,
    clientUuid,);

/**
 * Get offline sessions for client Returns a list of offline user sessions associated with this client
 */
realm = 8146877387251016;
clientUuid = 2442875146593271;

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
realm = 'awful';
clientUuid = 'inasmuch';
clientScopeId = 'smoothly';

const putAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeId(realm,
    clientUuid,
    clientScopeId,);

/**
 * 
 */
realm = 'long';
clientUuid = 'oh';
clientScopeId = 'waist';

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
    id: 'under',
    name: 'nectarine',
    protocol: 'deck',
    protocolMapper: 'jaywalk',
    consentRequired: false,
    consentText: 'once',
    config: {

    },

};

const postAdminRealmsRealmClientsClientUuidProtocolMappersModelsResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidProtocolMappersModels(realm,
    clientUuid,
    protocolMapperRepresentation,);

/**
 * Get mapper by id
 */
realm = 'hard-to-find';
clientUuid = 'at';
id = 'careless';

const getAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidProtocolMappersModelsId(realm,
    clientUuid,
    id,);

/**
 * Update the mapper
 */
realm = 'queasy';
clientUuid = 'geez';
id = 'readily';
protocolMapperRepresentation = {
    id: 'pfft',
    name: 'bad',
    protocol: 'very',
    protocolMapper: 'now',
    consentRequired: true,
    consentText: 'brisk',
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
realm = 'furthermore';
clientUuid = 'huzzah';
id = 'reassuringly';

const deleteAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientsClientUuidProtocolMappersModelsId(realm,
    clientUuid,
    id,);

/**
 * Get mappers by name for a specific protocol
 */
realm = 'perky';
clientUuid = 'aside';
protocol = 'loudly';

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
clientUuid = true;

const getAdminRealmsRealmClientsClientUuidRolesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidRoles(realm,
    clientUuid,);

/**
 * Create a new role for the realm or client
 */
roleRepresentation = {
    id: 'second',
    name: 'gee',
    description: 'airport',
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
    containerId: 'knowledgeably',
    attributes: {

    },

};

const postAdminRealmsRealmClientsClientUuidRolesResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidRoles(realm,
    clientUuid,
    roleRepresentation,);

/**
 * Get a role by name
 */
realm = 'tributary';
clientUuid = 'gladly';
roleName = 'firsthand';

const getAdminRealmsRealmClientsClientUuidRolesRoleNameResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidRolesRoleName(realm,
    clientUuid,
    roleName,);

/**
 * Update a role by name
 */
realm = 'decryption';
clientUuid = 'piglet';
roleName = 'and';
roleRepresentation = {
    id: 'why',
    name: 'ew',
    description: 'molasses',
    scopeParamRequired: false,
    composite: false,
    composites: {
        realm: [],
        client: {

        },
        application: {

        },

    },
    clientRole: false,
    containerId: 'happy',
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
realm = 'gum';
clientUuid = 'dredger';
roleName = 'mostly';

const deleteAdminRealmsRealmClientsClientUuidRolesRoleNameResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientsClientUuidRolesRoleName(realm,
    clientUuid,
    roleName,);

/**
 * Get composites of the role
 */
realm = 'thorough';
clientUuid = 'without';
roleName = 'gestate';

const getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidRolesRoleNameComposites(realm,
    clientUuid,
    roleName,);

/**
 * Add a composite to the role
 */
realm = 'middle';
clientUuid = 'failing';
roleName = 'because';
roleRepresentation = [];

const postAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmClientsClientUuidRolesRoleNameComposites(realm,
    clientUuid,
    roleName,
    roleRepresentation,);

/**
 * Remove roles from the role&#x27;s composite
 */
realm = 'ack';
clientUuid = 'next';
roleName = 'cram';
roleRepresentation = [];

const deleteAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmClientsClientUuidRolesRoleNameComposites(realm,
    clientUuid,
    roleName,
    roleRepresentation,);

/**
 * Get client-level roles for the client that are in the role&#x27;s composite
 */
realm = 'woefully';
clientUuid = 'why';
roleName = 'than';
clientUuid = 'fluff';

const getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesClientsClientUuidResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesClientsClientUuid(realm,
    clientUuid,
    roleName,
    clientUuid,);

/**
 * Get realm-level roles of the role&#x27;s composite
 */
realm = 'shrill';
clientUuid = 'yum';
roleName = 'intent';

const getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesRealmResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesRealm(realm,
    clientUuid,
    roleName,);

/**
 * Returns a stream of groups that have the specified role name
 */
realm = 'packaging';
clientUuid = 'descent';
roleName = 'wonderful';

const getAdminRealmsRealmClientsClientUuidRolesRoleNameGroupsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidRolesRoleNameGroups(realm,
    clientUuid,
    roleName,);

/**
 * Return object stating whether role Authorization permissions have been initialized or not and a reference
 */
realm = 'hopelessly';
clientUuid = 'boohoo';
roleName = 'glisten';

const getAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissions(realm,
    clientUuid,
    roleName,);

/**
 * Return object stating whether role Authorization permissions have been initialized or not and a reference
 */
realm = 'now';
clientUuid = 'linseed';
roleName = 'ouch';
managementPermissionReference = {
    enabled: true,
    resource: 'since',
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
realm = 'husky';
clientUuid = 'stranger';
roleName = 'till';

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
clientUuid = true;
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
 * Get user sessions for client Returns a list of user sessions associated with this client

 */
realm = 611346109511265;
clientUuid = 1627375906162780;

const getAdminRealmsRealmClientsClientUuidUserSessionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmClientsClientUuidUserSessions(realm,
    clientUuid,);

/**
 * 
 */
realm = 'phooey';

const getAdminRealmsRealmComponentsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmComponents(realm,);

/**
 * 
 */
componentRepresentation = {
    id: 'disadvantage',
    name: 'specific',
    providerId: 'hotfoot',
    providerType: 'modulo',
    parentId: 'nor',
    subType: 'hmph',
    config: {

    },

};

const postAdminRealmsRealmComponentsResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmComponents(realm,
    componentRepresentation,);

/**
 * 
 */
realm = 'whenever';
id = 'wherever';

const getAdminRealmsRealmComponentsIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmComponentsId(realm,
    id,);

/**
 * 
 */
realm = 'for';
id = 'save';
componentRepresentation = {
    id: 'spark',
    name: 'coolly',
    providerId: 'fold',
    providerType: 'parade',
    parentId: 'outset',
    subType: 'because',
    config: {

    },

};

const putAdminRealmsRealmComponentsIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmComponentsId(realm,
    id,
    componentRepresentation,);

/**
 * 
 */
realm = 'spiffy';
id = 'junior';

const deleteAdminRealmsRealmComponentsIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmComponentsId(realm,
    id,);

/**
 * List of subcomponent types that are available to configure for a particular parent component.
 */
realm = 'abaft';
id = 'circa';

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
realm = 'regularly';
clientScopeId = 'after';

const putAdminRealmsRealmDefaultDefaultClientScopesClientScopeIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmDefaultDefaultClientScopesClientScopeId(realm,
    clientScopeId,);

/**
 * 
 */
realm = 'woefully';
clientScopeId = 'to';

const deleteAdminRealmsRealmDefaultDefaultClientScopesClientScopeIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmDefaultDefaultClientScopesClientScopeId(realm,
    clientScopeId,);

/**
 * Get group hierarchy.  Only name and ids are returned.
 */

const getAdminRealmsRealmDefaultGroupsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmDefaultGroups(realm,);

/**
 * 
 */
realm = 'tuxedo';
groupId = 'victorious';

const putAdminRealmsRealmDefaultGroupsGroupIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmDefaultGroupsGroupId(realm,
    groupId,);

/**
 * 
 */
realm = 'earnest';
groupId = 'rapidly';

const deleteAdminRealmsRealmDefaultGroupsGroupIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmDefaultGroupsGroupId(realm,
    groupId,);

/**
 * Get realm optional client scopes. Only name and ids are returned.
 */

const getAdminRealmsRealmDefaultOptionalClientScopesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmDefaultOptionalClientScopes(realm,);

/**
 * 
 */
realm = 'aw';
clientScopeId = 'astride';

const putAdminRealmsRealmDefaultOptionalClientScopesClientScopeIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmDefaultOptionalClientScopesClientScopeId(realm,
    clientScopeId,);

/**
 * 
 */
realm = 'gladly';
clientScopeId = 'crossly';

const deleteAdminRealmsRealmDefaultOptionalClientScopesClientScopeIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmDefaultOptionalClientScopesClientScopeId(realm,
    clientScopeId,);

/**
 * Get events Returns all events, or filters them based on URL query parameters listed here
 */
realm = 'absent';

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
    eventsExpiration: 6605938508137953,
    eventsListeners: [],
    enabledEventTypes: [],
    adminEventsEnabled: true,
    adminEventsDetailsEnabled: true,

};

const putAdminRealmsRealmEventsConfigResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmEventsConfig(realm,
    realmEventsConfigRepresentation,);

/**
 * 
 */
realm = 'meanwhile';
path = 'than';

const getAdminRealmsRealmGroupByPathPathResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmGroupByPathPath(realm,
    path,);

/**
 * Get group hierarchy.  Only &#x60;name&#x60; and &#x60;id&#x60; are returned.  &#x60;subGroups&#x60; are only returned when using the &#x60;search&#x60; or &#x60;q&#x60; parameter. If none of these parameters is provided, the top-level groups are returned without &#x60;subGroups&#x60; being filled.
 */

const getAdminRealmsRealmGroupsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmGroups(realm,);

/**
 * create or add a top level realm groupSet or create child.
 */
groupRepresentation = {
    id: 'inasmuch',
    name: 'oh',
    path: 'warped',
    parentId: 'sniff',
    subGroupCount: 8385433516576205,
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
realm = 'ack';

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
    id: 'stealthily',
    name: 'notwithstanding',
    path: 'uh-huh',
    parentId: 'bah',
    subGroupCount: 378421182913495,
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
groupId = true;

const getAdminRealmsRealmGroupsGroupIdChildrenResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmGroupsGroupIdChildren(realm,
    groupId,);

/**
 * Set or create child.
 */
groupRepresentation = {
    id: 'at',
    name: 'scale',
    path: 'lifestyle',
    parentId: 'hm',
    subGroupCount: 3065068661346857,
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
    resource: 'huff',
    scopePermissions: {

    },

};

const putAdminRealmsRealmGroupsGroupIdManagementPermissionsResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmGroupsGroupIdManagementPermissions(realm,
    groupId,
    managementPermissionReference,);

/**
 * Get users Returns a stream of users, filtered according to query parameters
 */
realm = true;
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
realm = true;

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
    alias: 'at',
    displayName: 'pop',
    internalId: 'sneak',
    providerId: 'but',
    enabled: true,
    updateProfileFirstLoginMode: 'insecure',
    trustEmail: false,
    storeToken: true,
    addReadTokenRoleOnCreate: true,
    authenticateByDefault: true,
    linkOnly: false,
    hideOnLogin: false,
    firstBrokerLoginFlowAlias: 'brr',
    postBrokerLoginFlowAlias: 'than',
    organizationId: 'requirement',
    config: {

    },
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
    alias: 'westernise',
    displayName: 'underneath',
    internalId: 'as',
    providerId: 'huzzah',
    enabled: true,
    updateProfileFirstLoginMode: 'ew',
    trustEmail: false,
    storeToken: true,
    addReadTokenRoleOnCreate: true,
    authenticateByDefault: true,
    linkOnly: true,
    hideOnLogin: true,
    firstBrokerLoginFlowAlias: 'furlough',
    postBrokerLoginFlowAlias: 'cornet',
    organizationId: 'whine',
    config: {

    },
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
realm = 'appropriate';
alias = 'instantly';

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
    enabled: false,
    resource: 'technologist',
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
    id: 'blah',
    name: 'consequently',
    identityProviderAlias: 'meh',
    identityProviderMapper: 'indeed',
    config: {

    },

};

const postAdminRealmsRealmIdentityProviderInstancesAliasMappersResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmIdentityProviderInstancesAliasMappers(realm,
    alias,
    identityProviderMapperRepresentation,);

/**
 * Get mapper by id for the identity provider
 */
realm = 'even';
alias = 'because';
id = 'against';

const getAdminRealmsRealmIdentityProviderInstancesAliasMappersIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmIdentityProviderInstancesAliasMappersId(realm,
    alias,
    id,);

/**
 * Update a mapper for the identity provider
 */
realm = 't-shirt';
alias = 'brr';
id = 'powerfully';
identityProviderMapperRepresentation = {
    id: 'scowl',
    name: 'perfection',
    identityProviderAlias: 'huzzah',
    identityProviderMapper: 'righteously',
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
realm = 'proofread';
alias = 'capitalize';
id = 'when';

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
realm = 'volleyball';
providerId = 'despite';

const getAdminRealmsRealmIdentityProviderProvidersProviderIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmIdentityProviderProvidersProviderId(realm,
    providerId,);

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
realm = 'gosh';
locale = 'glimmer';

const getAdminRealmsRealmLocalizationLocaleResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmLocalizationLocale(realm,
    locale,);

/**
 * Import localization from uploaded JSON file
 */
realm = 'ugh';
locale = 'rigidly';
postAdminRealmsRealmLocalizationLocaleBody = {

};

const postAdminRealmsRealmLocalizationLocaleResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmLocalizationLocale(realm,
    locale,
    postAdminRealmsRealmLocalizationLocaleBody,);

/**
 * 
 */
realm = 'outside';
locale = 'ack';

const deleteAdminRealmsRealmLocalizationLocaleResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmLocalizationLocale(realm,
    locale,);

/**
 * 
 */
realm = 'how';
locale = 'worriedly';
key = 'house';

const getAdminRealmsRealmLocalizationLocaleKeyResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmLocalizationLocaleKey(realm,
    locale,
    key,);

/**
 * 
 */
realm = 'er';
locale = 'bandwidth';
key = 'out';
putAdminRealmsRealmLocalizationLocaleKeyBody = 'scratch';

const putAdminRealmsRealmLocalizationLocaleKeyResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmLocalizationLocaleKey(realm,
    locale,
    key,
    putAdminRealmsRealmLocalizationLocaleKeyBody,);

/**
 * 
 */
realm = 'than';
locale = 'atop';
key = 'before';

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
    id: 'too',
    name: 'loose',
    alias: 'card',
    enabled: true,
    description: 'anenst',
    redirectUrl: 'uh-huh',
    attributes: {

    },
    domains: [],
    members: [],
    identityProviders: [],

};

const postAdminRealmsRealmOrganizationsResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmOrganizations(realm,
    organizationRepresentation,);

/**
 * Returns the organizations associated with the user that has the specified id
 */
realm = 'serve';
memberId = 'dreary';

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
    id: 'whup',
    name: 'neatly',
    alias: 'upright',
    enabled: false,
    description: 'onto',
    redirectUrl: 'once',
    attributes: {

    },
    domains: [],
    members: [],
    identityProviders: [],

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
 * Returns all identity providers associated with the organization
 */

const getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdIdentityProviders(realm,
    orgId,);

/**
 * Adds the identity provider with the specified id to the organization
 */
postAdminRealmsRealmOrganizationsOrgIdIdentityProvidersBody = 'madly';

const postAdminRealmsRealmOrganizationsOrgIdIdentityProvidersResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmOrganizationsOrgIdIdentityProviders(realm,
    orgId,
    postAdminRealmsRealmOrganizationsOrgIdIdentityProvidersBody,);

/**
 * Returns the identity provider associated with the organization that has the specified alias
 */
realm = 'avalanche';
orgId = 'curry';
alias = 'on';

const getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAlias(realm,
    orgId,
    alias,);

/**
 * Removes the identity provider with the specified alias from the organization
 */
realm = 'worth';
orgId = 'friendly';
alias = 'winding';

const deleteAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAlias(realm,
    orgId,
    alias,);

/**
 * Returns a paginated list of organization members filtered according to the specified parameters
 */
realm = true;

const getAdminRealmsRealmOrganizationsOrgIdMembersResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdMembers(realm,
    orgId,);

/**
 * Adds the user with the specified id as a member of the organization
 */
postAdminRealmsRealmOrganizationsOrgIdMembersBody = 'till';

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
    id: 'secondary',

};

const postAdminRealmsRealmOrganizationsOrgIdMembersInviteExistingUserResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmOrganizationsOrgIdMembersInviteExistingUser(realm,
    orgId,
    postAdminRealmsRealmOrganizationsOrgIdMembersInviteExistingUserBody,);

/**
 * Invites an existing user or sends a registration link to a new user, based on the provided e-mail address.
 */
postAdminRealmsRealmOrganizationsOrgIdMembersInviteUserBody = {
    email: 'loudly',
    firstName: 'well',
    lastName: 'humor',

};

const postAdminRealmsRealmOrganizationsOrgIdMembersInviteUserResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmOrganizationsOrgIdMembersInviteUser(realm,
    orgId,
    postAdminRealmsRealmOrganizationsOrgIdMembersInviteUserBody,);

/**
 * Returns the member of the organization with the specified id
 */
realm = 'partially';
orgId = 'serve';
memberId = 'complete';

const getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdMembersMemberId(realm,
    orgId,
    memberId,);

/**
 * Removes the user with the specified id from the organization
 */
realm = 'eek';
orgId = 'unfortunately';
memberId = 'whirlwind';

const deleteAdminRealmsRealmOrganizationsOrgIdMembersMemberIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmOrganizationsOrgIdMembersMemberId(realm,
    orgId,
    memberId,);

/**
 * Returns the organizations associated with the user that has the specified id
 */
realm = 'ouch';
orgId = 'aggravating';
memberId = 'positively';

const getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdOrganizationsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdOrganizations(realm,
    orgId,
    memberId,);

/**
 * Partial export of existing realm into a JSON file.
 */

const postAdminRealmsRealmPartialExportResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmPartialExport(realm,);

/**
 * Partial import from a JSON file to an existing realm.
 */
postAdminRealmsRealmPartialImportBody = 'jam-packed';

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
    id: 'ceramics',
    name: 'euphonium',
    description: 'corrupt',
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
    containerId: 'until',
    attributes: {

    },

};

const postAdminRealmsRealmRolesResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmRoles(realm,
    roleRepresentation,);

/**
 * Get a specific role&#x27;s representation
 */
realm = 'reprimand';
roleId = 'bah';

const getAdminRealmsRealmRolesByIdRoleIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesByIdRoleId(realm,
    roleId,);

/**
 * Update the role
 */
realm = 'incidentally';
roleId = 'blind';
roleRepresentation = {
    id: 'down',
    name: 'meh',
    description: 'sashay',
    scopeParamRequired: false,
    composite: true,
    composites: {
        realm: [],
        client: {

        },
        application: {

        },

    },
    clientRole: false,
    containerId: 'enraged',
    attributes: {

    },

};

const putAdminRealmsRealmRolesByIdRoleIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmRolesByIdRoleId(realm,
    roleId,
    roleRepresentation,);

/**
 * Delete the role
 */
realm = 'celebrated';
roleId = 'since';

const deleteAdminRealmsRealmRolesByIdRoleIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmRolesByIdRoleId(realm,
    roleId,);

/**
 * Get role&#x27;s children Returns a set of role&#x27;s children provided the role is a composite.
 */
realm = 'yet';
roleId = 'gosh';

const getAdminRealmsRealmRolesByIdRoleIdCompositesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesByIdRoleIdComposites(realm,
    roleId,);

/**
 * Make the role a composite role by associating some child roles
 */
realm = 'pension';
roleId = 'outside';
roleRepresentation = [];

const postAdminRealmsRealmRolesByIdRoleIdCompositesResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmRolesByIdRoleIdComposites(realm,
    roleId,
    roleRepresentation,);

/**
 * Remove a set of roles from the role&#x27;s composite
 */
realm = 'how';
roleId = 'although';
roleRepresentation = [];

const deleteAdminRealmsRealmRolesByIdRoleIdCompositesResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmRolesByIdRoleIdComposites(realm,
    roleId,
    roleRepresentation,);

/**
 * Get client-level roles for the client that are in the role&#x27;s composite
 */
realm = 'lest';
roleId = 'fooey';
clientUuid = 'aha';

const getAdminRealmsRealmRolesByIdRoleIdCompositesClientsClientUuidResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesByIdRoleIdCompositesClientsClientUuid(realm,
    roleId,
    clientUuid,);

/**
 * Get realm-level roles that are in the role&#x27;s composite
 */
realm = 'when';
roleId = 'accurate';

const getAdminRealmsRealmRolesByIdRoleIdCompositesRealmResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesByIdRoleIdCompositesRealm(realm,
    roleId,);

/**
 * Return object stating whether role Authorization permissions have been initialized or not and a reference
 */
realm = 'whenever';
roleId = 'dental';

const getAdminRealmsRealmRolesByIdRoleIdManagementPermissionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesByIdRoleIdManagementPermissions(realm,
    roleId,);

/**
 * Return object stating whether role Authorization permissions have been initialized or not and a reference
 */
realm = 'lest';
roleId = 'bah';
managementPermissionReference = {
    enabled: false,
    resource: 'heavily',
    scopePermissions: {

    },

};

const putAdminRealmsRealmRolesByIdRoleIdManagementPermissionsResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmRolesByIdRoleIdManagementPermissions(realm,
    roleId,
    managementPermissionReference,);

/**
 * Get a role by name
 */
realm = 'yowza';
roleName = 'cauliflower';

const getAdminRealmsRealmRolesRoleNameResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesRoleName(realm,
    roleName,);

/**
 * Update a role by name
 */
realm = 'inveigle';
roleName = 'shameless';
roleRepresentation = {
    id: 'repeat',
    name: 'able',
    description: 'as',
    scopeParamRequired: true,
    composite: true,
    composites: {
        realm: [],
        client: {

        },
        application: {

        },

    },
    clientRole: false,
    containerId: 'diligently',
    attributes: {

    },

};

const putAdminRealmsRealmRolesRoleNameResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmRolesRoleName(realm,
    roleName,
    roleRepresentation,);

/**
 * Delete a role by name
 */
realm = 'geez';
roleName = 'yowza';

const deleteAdminRealmsRealmRolesRoleNameResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmRolesRoleName(realm,
    roleName,);

/**
 * Get composites of the role
 */
realm = 'yahoo';
roleName = 'round';

const getAdminRealmsRealmRolesRoleNameCompositesResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesRoleNameComposites(realm,
    roleName,);

/**
 * Add a composite to the role
 */
realm = 'fooey';
roleName = 'truthfully';
roleRepresentation = [];

const postAdminRealmsRealmRolesRoleNameCompositesResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmRolesRoleNameComposites(realm,
    roleName,
    roleRepresentation,);

/**
 * Remove roles from the role&#x27;s composite
 */
realm = 'opposite';
roleName = 'off';
roleRepresentation = [];

const deleteAdminRealmsRealmRolesRoleNameCompositesResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmRolesRoleNameComposites(realm,
    roleName,
    roleRepresentation,);

/**
 * Get client-level roles for the client that are in the role&#x27;s composite
 */
realm = 'whose';
roleName = 'record';
clientUuid = 'so';

const getAdminRealmsRealmRolesRoleNameCompositesClientsClientUuidResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesRoleNameCompositesClientsClientUuid(realm,
    roleName,
    clientUuid,);

/**
 * Get realm-level roles of the role&#x27;s composite
 */
realm = 'matter';
roleName = 'softly';

const getAdminRealmsRealmRolesRoleNameCompositesRealmResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesRoleNameCompositesRealm(realm,
    roleName,);

/**
 * Returns a stream of groups that have the specified role name
 */
realm = 'furthermore';
roleName = 'huddle';

const getAdminRealmsRealmRolesRoleNameGroupsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesRoleNameGroups(realm,
    roleName,);

/**
 * Return object stating whether role Authorization permissions have been initialized or not and a reference
 */
realm = 'habit';
roleName = 'little';

const getAdminRealmsRealmRolesRoleNameManagementPermissionsResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesRoleNameManagementPermissions(realm,
    roleName,);

/**
 * Return object stating whether role Authorization permissions have been initialized or not and a reference
 */
realm = 'anenst';
roleName = 'which';
managementPermissionReference = {
    enabled: true,
    resource: 'afford',
    scopePermissions: {

    },

};

const putAdminRealmsRealmRolesRoleNameManagementPermissionsResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmRolesRoleNameManagementPermissions(realm,
    roleName,
    managementPermissionReference,);

/**
 * Returns a stream of users that have the specified role name.
 */
realm = 'hence';
roleName = 'duh';

const getAdminRealmsRealmRolesRoleNameUsersResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmRolesRoleNameUsers(realm,
    roleName,);

/**
 * Remove a specific user session.
 */
realm = 'duh';
session = 'wiggly';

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
    id: 'until',
    username: 'per',
    firstName: 'obediently',
    lastName: 'delight',
    email: 'slimy',
    emailVerified: true,
    attributes: {

    },
    userProfileMetadata: {
        attributes: [],
        groups: [],

    },
    self: 'to',
    origin: 'joshingly',
    createdTimestamp: 764795800633935,
    enabled: true,
    totp: true,
    federationLink: 'enormously',
    serviceAccountClientId: 'though',
    credentials: [],
    disableableCredentialTypes: [],
    requiredActions: [],
    federatedIdentities: [],
    realmRoles: [],
    clientRoles: {

    },
    clientConsents: [],
    notBefore: 875103182957556,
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
    enabled: false,
    resource: 'whoa',
    scopePermissions: {

    },

};

const putAdminRealmsRealmUsersManagementPermissionsResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmUsersManagementPermissions(realm,
    managementPermissionReference,);

/**
 * Returns the number of users that match the given criteria.
 */
realm = 'hutch';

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
realm = true;
userId = true;

const getAdminRealmsRealmUsersUserIdResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersUserId(realm,
    userId,);

/**
 * Update the user
 */
userRepresentation = {
    id: 'officially',
    username: 'excitedly',
    firstName: 'underneath',
    lastName: 'retract',
    email: 'masculinize',
    emailVerified: true,
    attributes: {

    },
    userProfileMetadata: {
        attributes: [],
        groups: [],

    },
    self: 'huzzah',
    origin: 'um',
    createdTimestamp: 221870599376603,
    enabled: false,
    totp: true,
    federationLink: 'as',
    serviceAccountClientId: 'failing',
    credentials: [],
    disableableCredentialTypes: [],
    requiredActions: [],
    federatedIdentities: [],
    realmRoles: [],
    clientRoles: {

    },
    clientConsents: [],
    notBefore: 6886234761299686,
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
realm = 'punctually';
userId = 'near';
client = 'aha';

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
realm = 'wash';
userId = 'oh';
credentialId = 'furthermore';

const deleteAdminRealmsRealmUsersUserIdCredentialsCredentialIdResponseData = keycloakAdminRESTAPIClient.deleteAdminRealmsRealmUsersUserIdCredentialsCredentialId(realm,
    userId,
    credentialId,);

/**
 * Move a credential to a position behind another credential
 */
realm = 'tentacle';
userId = 'average';
credentialId = 'inquisitively';
newPreviousCredentialId = 'yum';

const postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveAfterNewPreviousCredentialIdResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveAfterNewPreviousCredentialId(realm,
    userId,
    credentialId,
    newPreviousCredentialId,);

/**
 * Move a credential to a first position in the credentials list of the user
 */
realm = 'pushy';
userId = 'vaguely';
credentialId = 'quiet';

const postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveToFirstResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveToFirst(realm,
    userId,
    credentialId,);

/**
 * Update a credential label for a user
 */
realm = 'er';
userId = 'into';
credentialId = 'um';
putAdminRealmsRealmUsersUserIdCredentialsCredentialIdUserLabelBody = 'fledgling';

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
realm = 'of';
userId = 'deficient';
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
realm = 'victoriously';
userId = 'impanel';
provider = 'opposite';

const postAdminRealmsRealmUsersUserIdFederatedIdentityProviderResponseData = keycloakAdminRESTAPIClient.postAdminRealmsRealmUsersUserIdFederatedIdentityProvider(realm,
    userId,
    provider,);

/**
 * Remove a social login provider from user
 */
realm = 'pocket-watch';
userId = 'snarling';
provider = 'who';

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
realm = 'afore';
userId = 'boiling';

const getAdminRealmsRealmUsersUserIdGroupsCountResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersUserIdGroupsCount(realm,
    userId,);

/**
 * 
 */
realm = 'likewise';
userId = 'overvalue';
groupId = 'upbeat';

const putAdminRealmsRealmUsersUserIdGroupsGroupIdResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmUsersUserIdGroupsGroupId(realm,
    userId,
    groupId,);

/**
 * 
 */
realm = 'busily';
userId = 'enraged';
groupId = 'acknowledge';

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
realm = 'so';
userId = 'trash';
clientUuid = 'thoroughly';

const getAdminRealmsRealmUsersUserIdOfflineSessionsClientUuidResponseData = keycloakAdminRESTAPIClient.getAdminRealmsRealmUsersUserIdOfflineSessionsClientUuid(realm,
    userId,
    clientUuid,);

/**
 * Set up a new password for the user.
 */
credentialRepresentation = {
    id: 'babushka',
    type: 'genuine',
    userLabel: 'department',
    createdDate: 1549332639036960,
    secretData: 'hidden',
    credentialData: 'eek',
    priority: 1930159000538833,
    value: 'tousle',
    temporary: false,
    device: 'woot',
    hashedSaltedValue: 'far',
    salt: 'baseboard',
    hashIterations: 6882848546309526,
    counter: 5465574656341242,
    algorithm: 'old',
    digits: 1261221948454419,
    period: 3415126198627216,
    config: {

    },
    federationLink: 'jaggedly',

};

const putAdminRealmsRealmUsersUserIdResetPasswordResponseData = keycloakAdminRESTAPIClient.putAdminRealmsRealmUsersUserIdResetPassword(realm,
    userId,
    credentialRepresentation,);

/**
 * Send an email to the user with a link they can click to reset their password.
 */
realm = 'properly';
userId = 'that';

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
realm = 'famously';
userId = 'among';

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

}
