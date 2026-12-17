/**
 * Owns view selection and navigation wiring.
 * Rendering functions remain supplied by the application composition root.
 */
export function createAppRouter({root,nav,views,initialView="play"}){
  let currentView=null;

  function navigate(nextView,context=null){
    const view=views[nextView]?nextView:"campaign";
    currentView=view;
    nav.forEach(button=>button.classList.toggle("active",button.dataset.view===view));
    return views[view](context);
  }

  function onNavigationClick(event){
    navigate(event.currentTarget.dataset.view);
  }

  function onRootClick(event){
    const target=event.target.closest?.("[data-view]");
    if(target)navigate(target.dataset.view);
  }

  function onPlayHome(){
    navigate("play");
  }

  function onCampaignLaunch(event){
    navigate("play",event.detail);
  }

  nav.forEach(button=>button.addEventListener("click",onNavigationClick));
  root.addEventListener("click",onRootClick);
  root.addEventListener("play-home",onPlayHome);
  root.addEventListener("campaign-launch",onCampaignLaunch);
  navigate(initialView);

  return {
    navigate,
    getCurrentView:()=>currentView,
    destroy(){
      nav.forEach(button=>button.removeEventListener("click",onNavigationClick));
      root.removeEventListener("click",onRootClick);
      root.removeEventListener("play-home",onPlayHome);
      root.removeEventListener("campaign-launch",onCampaignLaunch);
    }
  };
}
