import { computed, watch } from "vue";
import { defineStore } from "pinia";
import { jwtDecode } from "jwt-decode";
import authService from "@/services/auth";
// import { useEdition } from "./edition";
import { showMessage } from "@/utils/toastify";
import { useStorage } from "@vueuse/core";
import router from "@/router";

export const useAuth = defineStore("user", () => {
  const state = useStorage("state_user", {
    isLogged: false,
    user: {
      id: "",
      name: "",
      email: "",
      user_type: "",
      is_management: "",
      team: null,
      is_advisor: null,
      is_evaluator: null,
      is_collaborator: null,
      // LGPD: aceitou a versão atual dos termos (vem do backend; undefined = ainda não sabemos = não aceitou)
      termos_aceitos: false as boolean | undefined,
    },
    tokenEmail: "",
    students: [] as Array<{ id: string; name: string }>,
    token: "",
    refresh: "",
    resetPasswordToken: "",
    team: null,
    userTeam: {},
    userThemes: [],
  });

  // const editionStore = useEdition();

  const isLogged = computed(() => state.value.isLogged);
  const user = computed(() => state.value.user);
  const token = computed(() => state.value.token);
  const refresh = computed(() => state.value.refresh);
  const resetPasswordToken = computed(() => state.value.resetPasswordToken);
  const uid = computed(() => state.value.user.id);
  // LGPD: aceitou a versão atual dos termos de uso e da política de privacidade?
  const termosAceitos = computed(() => state.value.user?.termos_aceitos === true);
  // métricas: manda o id do usuário logado para o Matomo e o OpenReplay (null no logout).
  // Só depois do aceite dos termos: antes disso a navegação não é gravada.
  watch(
    () => [state.value.user?.id, termosAceitos.value] as const,
    ([id, aceitos]) => (window as unknown as { __metricasUsuario?: (id: string | number | null) => void }).__metricasUsuario?.(id && aceitos ? id : null),
    { immediate: true }
  );
  const formattedStudents = computed(() => {
    return state.value.students.map((student: { name: string }) => {
      return student.name;
    });
  });
  const students = computed(() => state.value.students);
  // const isOpenForWork = computed(
  //   () => state.value.user.user_type === "STUDENT" && editionStore.isOpenForWork
  // );
  // const isOpenForRegister = computed(
  //   () =>
  //     state.value.user.user_type === "TEACHER" && editionStore.isOpenForRegister
  // );
  // const isOpenForEvaluation = computed(
  //   () =>
  //     state.value.user.user_type === "TEACHER" &&
  //     editionStore.isOpenForEvaluation
  // );
  // const isOpenForAprove = computed(() => editionStore.isOpenForAprove);
  const team = computed(() => state.value.team);
  const userTeam = computed(() => state.value.userTeam);
  const userThemes = computed(() => state.value.userThemes);

  const setTokenEmail = (email: string) => {
    state.value.tokenEmail = email;
  }

  const isJwtExpired = (jwt: string) => {
    if (!jwt) return true;

    try {
      const decoded = jwtDecode<{ exp?: number }>(jwt);
      const now = Date.now() / 1000;

      return !decoded.exp || decoded.exp < now;
    } catch (error) {
      return true;
    }
  }

  const hasValidRefreshToken = () => {
    return refresh.value !== "" && !isJwtExpired(refresh.value);
  }

  const isAccessTokenExpired = () => {
    return isJwtExpired(token.value);
  }

  const checkAuth = async () => {
    try {
      if (hasValidRefreshToken() && isAccessTokenExpired()) {
        await refreshToken();
        state.value.isLogged = true;
      } else if (state.value.isLogged && isAccessTokenExpired()) {
        expireSession();
      }
    } catch (error) {
      console.error(error);
    }

    // O usuario so era gravado no login; mudancas feitas depois (flag de gestao,
    // nome, turma...) so apareciam saindo e entrando de novo. Atualiza ao abrir o app.
    if (state.value.isLogged) await refreshUser(true);
  };

  function expireSession() {
    logout()
    router.push('/auth/login')
     setTimeout(()=>{
      showMessage('Sua sessão expirou, faça login novamente', 'error', 2000, 'top-right', 'light', false)
     },500)
  }

  const isTokenExpired = () => {
    if (!isAccessTokenExpired()) {
      return false;
    }

    if (hasValidRefreshToken()) {
      return false;
    }

    expireSession();
    return true;
  }

  // Renovação única: com ROTATE_REFRESH_TOKENS + blacklist, o refresh token só vale
  // uma vez. Se checkAuth (ao abrir o app) e o interceptor de 401 renovassem ao
  // mesmo tempo, a segunda chamada caía em "token não é válido para qualquer tipo
  // de token" e derrubava a sessão. Quem chega durante uma renovação espera a mesma.
  let refreshInFlight: Promise<string> | null = null;

  const refreshToken = () => {
    if (refreshInFlight) return refreshInFlight;

    refreshInFlight = (async () => {
      try {
        const { access, refresh } = await authService.refreshToken(state.value.refresh);
        state.value.token = access;
        // Com ROTATE_REFRESH_TOKENS ativo, cada refresh invalida o token anterior
        // e devolve um novo — precisa ser guardado, senão o próximo refresh falha.
        if (refresh) state.value.refresh = refresh;
        state.value.isLogged = true;
        return access as string;
      } catch (error) {
        console.error(error);
        throw error;
      }
    })().finally(() => {
      refreshInFlight = null;
    });

    return refreshInFlight;
  };

  const getPassword = async () => {
    try {
      const data = await authService.forgetPassword(state.value?.tokenEmail);
      return data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const resetPassword = async (password: string) => {
    try {
      if (!state.value.resetPasswordToken) {
        return;
      }
      const data = await authService.resetPassword(
        password,
        state.value.resetPasswordToken
      );
      return data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const verifyToken = async (token: string) => {
    try {
      await authService.verifyToken(token);
      state.value.resetPasswordToken = token;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const { access, refresh } = await authService.login(email, password);
      // eslint-disable-next-line camelcase
      const decoded_token = jwtDecode(access);
      state.value.isLogged = true;
      state.value.token = access;
      state.value.refresh = refresh;
      // @ts-ignore
      state.value.user = await authService.getUser(decoded_token?.user_id);
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const logout = () => {
    const refreshTokenValue = state.value.refresh;
    state.value.isLogged = false;
    state.value.token = "";
    state.value.refresh = "";
    // Revoga o refresh token no servidor (blacklist) em vez de só limpar o estado local,
    // para que um token vazado não continue válido pelo resto do prazo dele.
    // Best-effort: se a revogação falhar (ex: já expirado), o usuário já está deslogado localmente.
    if (refreshTokenValue) {
      authService.logout(refreshTokenValue).catch((error) => {
        console.error("Erro ao revogar token no logout:", error);
      });
    }
    state.value.user = {
      id: "",
      name: "",
      email: "",
      user_type: "",
      is_management: "",
      team: null,
      is_advisor: null,
      is_evaluator: null,
      is_collaborator: null,
      termos_aceitos: false,
    };
    state.value.team = null;
    state.value.userTeam = {};
    router.push('/')
  };

  // LGPD: registra o aceite no backend e libera o uso (a janela de termos some)
  const aceitarTermos = async () => {
    await authService.aceitarTermos();
    state.value.user = { ...state.value.user, termos_aceitos: true };
  };

  const getStudents = async () => {
    try {
      const data = await authService.getStudents();
      state.value.students = data;
    } catch (error) {
      console.error(error);
    }
  };

  const getUserInfo = async () => {
    try {
      const data = await authService.getUser(state.value.user.id);
      // Mescla (nao troca): campos que so existem no cliente, como team, nao se perdem.
      if (data) state.value.user = { ...state.value.user, ...data };
    } catch (error) {
      console.error(error);
    }
  };

  // Releitura silenciosa do usuario logado. Sem `force`, respeita um intervalo minimo
  // pra nao bater na API toda vez que o usuario volta pra aba.
  let lastUserRefresh = 0;
  const USER_REFRESH_MIN_INTERVAL_MS = 60_000;

  const refreshUser = async (force = false) => {
    if (!state.value.isLogged || !state.value.user?.id) return;

    const now = Date.now();
    if (!force && now - lastUserRefresh < USER_REFRESH_MIN_INTERVAL_MS) return;

    lastUserRefresh = now;
    await getUserInfo();
  };

  const getUser = async (id: string) => {
    try {
      const data = await authService.getUser(id);
      return data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const GetMe = async () => {
      state.value.user = await authService.GetMe()
  
  }

  const getUserTeam = async () => {
    try {
      const data = await authService.getUserTeam(state.value.user.id);
      state.value.userTeam = data[0];
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const getTeam = async (id: string) => {
    try {
      const data = await authService.getTeam(id);
      state.value.team = data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const leaveTeam = async (team: any) => {
    try {
      await authService.updateTeam(team.id, team);
      state.value.team = null;
      state.value.user.team = null;
    } catch (error) {
      console.error(error);
      showMessage(
        "Erro ao sair do grupo.",
        "error",
        3000,
        "top-right",
        "light",
        false
      );
      throw error;
    }
  };

  const createTeam = async (team: any) => {
    try {
      
      const data = await authService.createTeam(team);
      
      await getTeam(data.id);
    } catch (error: any) {
      showMessage(
        error.message,
        "error",
        3000,
        "top-right",
        "light",
        false
      );
      throw error;
    }
  };

  const deleteTeam = async (id: string | number) => {
    await authService.deleteTeam(id);
    if ((state.value.team as any)?.id === id) {
      state.value.team = null;
    }
  };

  const updateTeam = async (team: any) => {
    try {
      await authService.updateTeam(team.id, team);
      await getTeam(team.id);
    } catch (error: any) {
      showMessage(
        error.message,
        "error",
        3000,
        "top-right",
        "light",
        false
      );
      throw error;
    }
  };

  const resendInvite = async (data: any) => {
    try {
      await authService.resendInvite(data);
      await getTeam(data.team_id);
      showMessage(
        "Convite reenviado.",
        "success",
        3000,
        "top-right",
        "light",
        false
      );
    } catch (error) {
      console.error(error);
      showMessage(
        "Erro ao reenviar convite.",
        "error",
        3000,
        "top-right",
        "light",
        false
      );
      throw error;
    }
  };

  const getUserThemes = async (id:string) => {
    try {
      const data = await authService.getUserThemes(id);
      state.value.userThemes = data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const searchUsers = async (search: string, type: string) => {
    try {
      const data = await authService.searchUsers(search, type);
     
      return data;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

  const searchTeacher = async (search: string, type: string) => {
    try {
      const data = await authService.searchTeacher(search, type);
      
      return data;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

  const getEvaluatorByUserId = async(userId: string) => {
    try {
      const data = await authService.getEvaluatorByUserId(userId);
      return data;
    } catch (error) {
      console.error(error);
      return [];
    }
  }

  return {
    isLogged,
    user,
    token,
    refresh,
    resetPasswordToken,
    uid,
    formattedStudents,
    students,
    team,
    isTokenExpired,
    refreshToken,
    getStudents,
    getUser,
    getUserInfo,
    getPassword,
    resetPassword,
    verifyToken,
    checkAuth,
    refreshUser,
    termosAceitos,
    aceitarTermos,
    login,
    logout,
    getTeam,
    leaveTeam,
    createTeam,
    deleteTeam,
    updateTeam,
    resendInvite,
    userTeam,
    getUserTeam,
    getUserThemes,
    userThemes,
    searchUsers,
    setTokenEmail,
    getEvaluatorByUserId,
    GetMe,
    searchTeacher
  };
});
