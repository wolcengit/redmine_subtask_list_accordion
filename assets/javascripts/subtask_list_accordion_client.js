function initializeSubtaskListAccordionClient(rows, expanded)
{
  var parents = [];
  rows.each(function(index){
    var row = $(this);
    var levelMatch = (row.attr('class') || '').match(/\bidnt-(\d+)\b/);
    var level = levelMatch ? Number(levelMatch[1]) : 0;

    while (parents.length && Number(parents[parents.length - 1].attr('rank')) >= level)
    {
      parents.pop().attr('ce', index - 1);
    }
    row.attr({rank: level, cs: index + 1, ce: index});
    if (parents.length)
    {
      var parent = parents[parents.length - 1];
      if (!parent.hasClass('haschild'))
      {
        parent.addClass('haschild').addClass(expanded ? 'expand' : 'collapse');
        parent.children('td.subject').prepend('<span class="treearrow"></span>');
      }
    }
    if (level > 0 && !expanded) row.hide();
    parents.push(row);
  });

  while (parents.length) parents.pop().attr('ce', rows.length - 1);
}
