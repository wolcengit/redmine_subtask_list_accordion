var slaTRs;

function setAccordionState(rows, expanded)
{
  rows.filter('.haschild').toggleClass('expand', expanded).toggleClass('collapse', !expanded)
    .find('td.subject > span.treearrow').attr('aria-expanded', String(expanded));
}

function accordionDescendants(parentTR)
{
  return slaTRs.slice(Number(parentTR.attr('cs')), Number(parentTR.attr('ce')) + 1);
}

function childIssueShowOrHide(parentTR)
{
  var children = accordionDescendants(parentTR);
  var expanded = parentTR.hasClass('expand');
  setAccordionState(parentTR, !expanded);
  if (expanded)
  {
    children.hide();
    setAccordionState(children, false);
  }
  else
  {
    children.filter('[rank="' + (Number(parentTR.attr('rank')) + 1) + '"]').show();
  }
}

function seletedTreeOpen()
{
  slaTRs.filter(':has(td.checkbox > input:checked)').filter('.haschild').each(function(){
    var parentTR = $(this);
    var children = accordionDescendants(parentTR);
    children.show();
    setAccordionState(children.add(parentTR), true);
  });
}

function seletedTreeClose()
{
  slaTRs.filter(':has(td.checkbox > input:checked)').filter('.haschild').each(function(){
    var parentTR = $(this);
    var children = accordionDescendants(parentTR);
    children.hide();
    setAccordionState(children.add(parentTR), false);
  });
}

function allExpandNext()
{
  var parentTR = slaTRs.filter(':has(td.checkbox > input:checked)');
  if (parentTR.length !== 1 || !parentTR.hasClass('haschild')) return;

  var selectedRank = Number(parentTR.attr('rank'));
  slaTRs.filter('.haschild.collapse').each(function(){
    var currentTR = $(this);
    if (Number(currentTR.attr('rank')) <= selectedRank) childIssueShowOrHide(currentTR);
  });
}

$(function(){
  slaTRs = $('#issue_tree table.list.issues > tbody > tr.issue');
  if (!slaTRs.length) return;

  if (typeof initializeSubtaskListAccordionClient === 'function')
  {
    initializeSubtaskListAccordionClient(slaTRs, !!window.subtaskListAccordionExpandTreeAtFirst);
  }

  slaTRs.each(function(){
    var row = $(this);
    this.style.setProperty('--sla-level', row.attr('rank') || '0');
  });
  slaTRs.find('td.subject > span.treearrow').attr({role: 'button', tabindex: '0'})
    .each(function(){
      $(this).attr('aria-expanded', String($(this).closest('tr').hasClass('expand')));
    }).on('click keydown', function(event){
      if (event.type === 'keydown' && event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      event.stopPropagation();
      childIssueShowOrHide($(this).closest('tr'));
    });

  $('a.subtask_all_expand').on('click', function(event){
    event.preventDefault();
    slaTRs.show();
    setAccordionState(slaTRs, true);
  });
  $('a.subtask_all_collapse').on('click', function(event){
    event.preventDefault();
    slaTRs.filter(function(){ return Number($(this).attr('rank')) > 0; }).hide();
    setAccordionState(slaTRs, false);
  });

  var controls = $('div.accordion_control');
  var heading = $('#issue_tree > p').first();
  if (heading.length) controls.insertAfter(heading);
  else controls.prependTo('#issue_tree');
});
